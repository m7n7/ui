import type { ShortcutEntry, Shortcuts } from "../types.js"
import {
  findDuplicateKey,
  toActiveEntries,
  toShortcutEntries,
} from "./shortcuts.js"

/** A mounted layer, and the layer around it */
type LayerRecord = {
  name: string
  /** The nearest mounted layer around it, `undefined` at the top */
  parentId: string | undefined
}

/** The shortcuts one component binds, to a layer or to base */
type Binding = {
  /** The layer, `undefined` for base */
  layerId: string | undefined
  /**
   * The layer's name, `base` for base. A binding can come before its layer,
   * as React runs a child's effects before its parent's
   */
  layerName: string
  /** Its newest shortcuts. A read at the time of the key keeps the newest `run` */
  readShortcuts: () => Shortcuts
}

/** The state the hooks read. A change replaces it, so React sees the change */
type KeyboardState = {
  layers: ReadonlyMap<string, LayerRecord>
  bindings: ReadonlyMap<string, Binding>
  /** The active layer, `undefined` when none is: then only base runs */
  activeId: string | undefined
  /** Whether `$mod` is ⌘, on Apple's platforms, else Ctrl */
  isApple: boolean
}

type KeyboardStore = {
  getState: () => KeyboardState
  subscribe: (listener: () => void) => () => void
  /** Add a layer, or update its name or parent */
  setLayer: (id: string, layer: LayerRecord) => void
  /**
   * Remove a layer, when it unmounts. The layers inside it move to its parent,
   * and so does the active layer
   */
  removeLayer: (id: string) => void
  /**
   * Add a component's shortcuts. The returned function removes them
   *
   * @throws {Error} When a key is bound twice in the layer
   */
  addBinding: (id: string, binding: Binding) => () => void
  /** Make a layer active, or none with `undefined` */
  activate: (id: string | undefined) => void
  /**
   * Check whether a layer claimed the event. React passes a focus or a pointer
   * press from the innermost layer out, through each layer around it: the
   * first one claims it, and the layers around it find it claimed
   */
  isClaimed: (event: Event) => boolean
  /** Claim an event for the layer that saw it first, the innermost */
  claim: (event: Event) => void
}

/**
 * Format the error of a key bound twice in one layer.
 *
 * @example
 * formatDuplicateError("workspace", { key: "e", labels: ["Edit mode", "Exit"] })
 * // => 'The key "e" is bound twice in the layer "workspace": "Edit mode" and "Exit"'
 */
const formatDuplicateError = (
  layer: string,
  { key, labels: [first, second] }: { key: string; labels: [string, string] }
): string =>
  `The key "${key}" is bound twice in the layer "${layer}": "${first}" and "${second}"`

/**
 * Build the store of a `KeyboardProvider`: its layers, their shortcuts, and
 * the active layer.
 *
 * @example
 * const store = buildKeyboardStore()
 * store.setLayer("a", { name: "workspace", parentId: undefined })
 * store.activate("a")
 * store.getState().activeId
 * // => "a"
 */
const buildKeyboardStore = ({
  isApple = false,
}: { isApple?: boolean } = {}): KeyboardStore => {
  let state: KeyboardState = {
    layers: new Map(),
    bindings: new Map(),
    activeId: undefined,
    isApple,
  }
  const listeners = new Set<() => void>()
  // Weak: an event drops out once the browser is done with it
  const claimedEvents = new WeakSet<Event>()

  const setState = (next: KeyboardState) => {
    state = next

    for (const listener of listeners) {
      listener()
    }
  }

  const removeLayer = (id: string) => {
    const removed = state.layers.get(id)
    const layers = new Map(state.layers)

    layers.delete(id)

    // The layers inside it now sit in its parent, so a path skips it
    for (const [childId, child] of layers) {
      if (child.parentId === id) {
        layers.set(childId, { ...child, parentId: removed?.parentId })
      }
    }

    setState({
      ...state,
      layers,
      activeId: state.activeId === id ? removed?.parentId : state.activeId,
    })
  }

  return {
    getState: () => state,
    subscribe: listener => {
      listeners.add(listener)

      return () => {
        listeners.delete(listener)
      }
    },
    setLayer: (id, layer) => {
      setState({ ...state, layers: new Map(state.layers).set(id, layer) })
    },
    removeLayer,
    addBinding: (id, binding) => {
      const sameLayer = [...state.bindings.values()].filter(
        other => other.layerId === binding.layerId
      )
      const duplicate = findDuplicateKey(
        [
          ...sameLayer.map(other => other.readShortcuts()),
          binding.readShortcuts(),
        ],
        { isApple: state.isApple }
      )

      if (duplicate !== undefined) {
        throw new Error(formatDuplicateError(binding.layerName, duplicate))
      }

      setState({ ...state, bindings: new Map(state.bindings).set(id, binding) })

      return () => {
        const bindings = new Map(state.bindings)

        bindings.delete(id)
        setState({ ...state, bindings })
      }
    },
    isClaimed: event => claimedEvents.has(event),
    claim: event => {
      claimedEvents.add(event)
    },
    activate: id => {
      if (id !== state.activeId) {
        setState({ ...state, activeId: id })
      }
    },
  }
}

/**
 * Find the path of a layer: its parents' names, then its own, outermost first.
 *
 * @example
 * findPath(layers, "settings-id")
 * // => ["workspace", "settings"]
 */
const findPath = (
  layers: ReadonlyMap<string, LayerRecord>,
  id: string | undefined
): string[] => {
  const layer = id === undefined ? undefined : layers.get(id)

  return layer === undefined
    ? []
    : [...findPath(layers, layer.parentId), layer.name]
}

/**
 * List what the user can press now: the active layer's shortcuts, then base's
 * whose keys the active layer does not use. A key runs the first entry that
 * has it, and the key bar shows the same list. A listed `run` calls the
 * newest one, eg. from a command palette.
 *
 * @example
 * toActiveShortcuts(store.getState())
 * // => [
 * //   { keys: ["Escape"], label: "Close", layer: "workspace.settings", run },
 * //   { keys: ["?", "F1"], label: "Settings", layer: "base", run },
 * // ]
 */
const toActiveShortcuts = (state: KeyboardState): ShortcutEntry[] => {
  const findEntries = (layerId: string | undefined) => {
    const layer =
      layerId === undefined ? "base" : findPath(state.layers, layerId).join(".")

    return [...state.bindings.values()]
      .filter(binding => binding.layerId === layerId)
      .flatMap(binding =>
        Object.entries(binding.readShortcuts()).flatMap(([keys, shortcut]) =>
          toShortcutEntries(
            { [keys]: shortcut },
            { layer, isApple: state.isApple }
          ).map(entry => ({
            ...entry,
            // A listed `run` calls the newest one, eg. from a command palette
            run: (event: KeyboardEvent) => {
              binding.readShortcuts()[keys]?.run(event)
            },
          }))
        )
      )
  }

  return toActiveEntries(
    state.activeId === undefined ? [] : findEntries(state.activeId),
    findEntries(undefined)
  )
}

export { buildKeyboardStore, findPath, toActiveShortcuts }
export type { Binding, KeyboardState, KeyboardStore, LayerRecord }
