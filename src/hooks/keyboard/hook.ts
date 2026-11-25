import { useContext, useEffect, useRef } from "react"

import { KeyboardContext } from "./context.js"
import type { KeyboardContextValue, Shortcuts } from "./context.js"

const getKeyboardContext = (
  context: KeyboardContextValue | undefined
): KeyboardContextValue => {
  if (!context) {
    throw new Error("The keyboard hooks need a KeyboardProvider above them")
  }

  return context
}

type UseShortcutsFn = (
  shortcuts: Shortcuts,
  props?: {
    /**
     * The layer of the shortcuts. Its keys win while it is selected
     *
     * @default "base"
     */
    layer?: string
  }
) => void

/**
 * Run a handler when the user presses its key, outside a text field, while
 * the component is mounted. A comma separates the keys of one handler. The
 * handlers may change on each render.
 *
 * @throws {Error} Outside a `KeyboardProvider`
 *
 * @example
 * useShortcuts({
 *   "/,ctrl+k,meta+k": () => searchRef.current?.focus(),
 *   "?,F1": () => setIsHelpOpen(true),
 * })
 */
const useShortcuts: UseShortcutsFn = (shortcuts, { layer = "base" } = {}) => {
  const { addShortcuts } = getKeyboardContext(useContext(KeyboardContext))
  const shortcutsRef = useRef(shortcuts)

  useEffect(() => {
    shortcutsRef.current = shortcuts
  })

  useEffect(
    () => addShortcuts(layer, () => shortcutsRef.current),
    [addShortcuts, layer]
  )
}

/**
 * Return `setLayer`, which selects the layer whose keys win, eg. while a
 * section has the focus. A key the layer lacks falls back to `base`.
 *
 * @throws {Error} Outside a `KeyboardProvider`
 *
 * @example
 * const { setLayer } = useKeyboard()
 *
 * <section onFocus={() => setLayer("editor")} onBlur={() => setLayer("base")}>
 */
const useKeyboard = (): Pick<KeyboardContextValue, "setLayer"> => {
  const { setLayer } = getKeyboardContext(useContext(KeyboardContext))

  return { setLayer }
}

export { useKeyboard, useShortcuts }
export type { UseShortcutsFn }
