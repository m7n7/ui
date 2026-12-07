import { useCallback, useContext, useMemo, useSyncExternalStore } from "react"

import {
  KeyboardContext,
  KeyboardLayerContext,
  getKeyboardContext,
} from "../../context.js"
import type { Shortcuts } from "../../types.js"
import { findPath } from "../../utils/store.js"
import { useBinding } from "../binding.js"

type KeyboardLayerState = {
  /** The layer's name, after its parents', eg. `["workspace", "settings"]`. Empty for base */
  path: readonly string[]
  /** Whether the layer's shortcuts run. Base's always do */
  isActive: boolean
}

type UseKeyboardResult = readonly [
  /** The nearest layer around the component, else base */
  layer: KeyboardLayerState,
  /** Make the layer active, eg. when the app opens an editor. In base, make none active */
  activate: () => void,
]

/**
 * Add shortcuts to the nearest layer around the component, else to base, and
 * read that layer. Without shortcuts, it only reads the layer.
 *
 * @throws {Error} Outside a `KeyboardProvider`
 * @throws {Error} When a key is bound twice in the layer, eg. `e` and `e,E`,
 *   or two components that bind `?` in base. The error names both labels
 *
 * @example
 * useKeyboard({ "?,F1": { label: "Settings", run: openSettings } })
 *
 * @example
 * const [{ path, isActive }, activate] = useKeyboard()
 * // => [{ path: ["workspace"], isActive: true }, activate]
 *
 * @see {@link KeyboardLayer} for a part of the page with its own shortcuts
 */
const useKeyboard = (shortcuts?: Shortcuts): UseKeyboardResult => {
  const { store } = getKeyboardContext(useContext(KeyboardContext))
  const layer = useContext(KeyboardLayerContext)
  const layerId = layer?.id
  // Two facts, not the whole state, so a change elsewhere does not re-render
  // the component. The path is a string: a snapshot must compare equal
  const isActive = useSyncExternalStore(
    store.subscribe,
    () => layerId === undefined || store.getState().activeId === layerId
  )
  const pathText = useSyncExternalStore(store.subscribe, () =>
    findPath(store.getState().layers, layerId).join(".")
  )

  useBinding(store, { shortcuts, layer })

  const path = useMemo(
    () => (pathText === "" ? [] : pathText.split(".")),
    [pathText]
  )
  const activate = useCallback(() => {
    store.activate(layerId)
  }, [store, layerId])

  const layerState = useMemo(() => ({ path, isActive }), [path, isActive])

  return [layerState, activate] as const
}

export { useKeyboard }
export type { KeyboardLayerState, UseKeyboardResult }
