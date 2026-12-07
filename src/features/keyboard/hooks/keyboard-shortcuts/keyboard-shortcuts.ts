import { useContext, useMemo, useSyncExternalStore } from "react"

import { KeyboardContext, getKeyboardContext } from "../../context.js"
import type { ShortcutEntry } from "../../types.js"
import { toActiveShortcuts } from "../../utils/store.js"

/**
 * What the user can press now, in order: the active layer's shortcuts, then
 * base's
 */
type UseKeyboardShortcutsResult = ShortcutEntry[]

/**
 * List what the user can press now: the active layer's shortcuts, then base's,
 * without the keys the active layer uses. With no layer active, base's only.
 *
 * A key runs the first entry that has it, and the key bar shows the same list.
 * A listed `run` calls the newest one, eg. from a command palette.
 *
 * @throws {Error} Outside a `KeyboardProvider`
 *
 * @example
 * useKeyboardShortcuts()
 * // => [
 * //   { keys: ["Escape"], label: "Close", layer: "workspace.settings", run },
 * //   { keys: ["?", "F1"], label: "Settings", layer: "base", run },
 * // ]
 *
 * @see {@link KeyBar} for a row that shows them
 */
const useKeyboardShortcuts = (): UseKeyboardShortcutsResult => {
  const { store } = getKeyboardContext(useContext(KeyboardContext))
  const state = useSyncExternalStore(store.subscribe, store.getState)

  return useMemo(() => toActiveShortcuts(state), [state])
}

export { useKeyboardShortcuts }
export type { UseKeyboardShortcutsResult }
