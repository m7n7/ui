import { useRender } from "@base-ui/react/use-render"
import {
  useContext,
  useId,
  useLayoutEffect,
  useMemo,
  useSyncExternalStore,
} from "react"
import type { FC, ReactElement, ReactNode, SyntheticEvent } from "react"

import {
  KeyboardContext,
  KeyboardLayerContext,
  getKeyboardContext,
} from "../context.js"
import css from "./layer.module.css"
import { cn } from "../../../utils/cn.js"
import { useBinding } from "../hooks/binding.js"
import type { Shortcuts } from "../types.js"

/** A layer's name: letters, digits and `-`, eg. `workspace` or `todo-2` */
const LAYER_NAME = /^[a-z0-9-]+$/iu

/**
 * Stop a layer whose name has another character, eg. a dot, which a path
 * joins the names with, or whose name is `base`, which names the shortcuts
 * that run anywhere.
 *
 * @throws {Error} When the name has a character other than a letter, a digit
 *   or `-`, or is `base` in any case
 */
const guardLayerName = (name: string): void => {
  if (!LAYER_NAME.test(name)) {
    throw new Error(`Layer name "${name}" must use letters, digits and "-"`)
  }

  if (name.toLowerCase() === "base") {
    throw new Error(
      `Layer name "${name}" is reserved: "base" names the shortcuts that run anywhere`
    )
  }
}

type KeyboardLayerProps = {
  /**
   * The layer's name: letters, digits and `-`, eg. `workspace`, but not
   * `base`. Its path joins it to its parents' with a dot
   */
  name: string
  /**
   * The layer's own shortcuts. The components inside it add theirs with
   * `useKeyboard`
   */
  shortcuts?: Shortcuts
  /**
   * The element the layer renders, in place of a `div`, as in Base UI, eg.
   * `<section className="grid" />`
   */
  render?: ReactElement
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
  children?: ReactNode
}

/**
 * A part of the page with its own shortcuts, in a named layer. Focus or a
 * pointer press inside it makes it the active layer. A layer inside another
 * has it as parent, through a portal too, eg. a drawer's. When it unmounts,
 * its parent becomes active.
 *
 * @throws {Error} Outside a `KeyboardProvider`, when its name has a
 *   character other than a letter, a digit or `-`, or when a key is bound
 *   twice in the layer
 *
 * @example
 * <KeyboardLayer
 *   name="workspace"
 *   shortcuts={{ e: { label: "Edit mode", run: toEdit } }}>
 *   <Scene />
 * </KeyboardLayer>
 *
 * @see {@link useKeyboard} for the shortcuts of a component inside a layer
 */
const KeyboardLayer: FC<KeyboardLayerProps> = ({
  name,
  shortcuts,
  render,
  className,
  children,
}) => {
  guardLayerName(name)

  const { store, areLayersVisible } = getKeyboardContext(
    useContext(KeyboardContext)
  )
  const parentId = useContext(KeyboardLayerContext)?.id
  const id = useId()
  const layer = useMemo(() => ({ id, name }), [id, name])
  const isActive = useSyncExternalStore(
    store.subscribe,
    () => store.getState().activeId === id
  )

  // A new name or parent updates the layer in place. Only an unmount removes
  // it, which moves the layers inside it to its parent
  useLayoutEffect(() => {
    store.setLayer(id, { name, parentId })
  }, [store, id, name, parentId])
  useLayoutEffect(
    () => () => {
      store.removeLayer(id)
    },
    [store, id]
  )
  useBinding(store, { shortcuts, layer })

  // React passes an event from the innermost layer out, through portals. The
  // innermost claims it
  const activateOnEvent = (event: SyntheticEvent) => {
    if (!store.isClaimed(event.nativeEvent)) {
      store.claim(event.nativeEvent)
      store.activate(id)
    }
  }

  const element = useRender({
    render,
    props: {
      "className": cn(
        css["base"],
        isActive && css["is-active"],
        areLayersVisible && css["are-layers-visible"],
        className
      ),
      children,
      "onFocus": activateOnEvent,
      "onPointerDown": activateOnEvent,
      // The layer's name is environment: every key below belongs to it
      "data-asd14-keyboard-layer": name,
    },
  })

  return <KeyboardLayerContext value={layer}>{element}</KeyboardLayerContext>
}

KeyboardLayer.displayName = "ASD14KeyboardLayer"

export { KeyboardLayer }
export type { KeyboardLayerProps }
