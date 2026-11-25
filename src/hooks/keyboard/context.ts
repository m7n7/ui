import { createContext } from "react"

/** Run when the user presses its key. It gets the event */
type ShortcutHandler = (event: KeyboardEvent) => void

/**
 * Handlers by key, eg. `{ "/,ctrl+k": focusSearch }`. A comma separates the
 * keys that run the same handler
 */
type Shortcuts = Record<string, ShortcutHandler>

type KeyboardContextValue = {
  /**
   * Add the shortcuts of one caller to a layer. `readShortcuts` returns its
   * latest handlers. The returned function removes them
   */
  addShortcuts: (layer: string, readShortcuts: () => Shortcuts) => () => void
  /** Select the layer whose keys win, eg. while a section has the focus */
  setLayer: (layer: string) => void
}

/** `undefined` outside `KeyboardProvider`, so the hooks can tell */
const KeyboardContext = createContext<KeyboardContextValue | undefined>(
  undefined
)

export { KeyboardContext }
export type { KeyboardContextValue, ShortcutHandler, Shortcuts }
