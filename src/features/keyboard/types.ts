/** A shortcut as an app binds it: its label, and the function its keys run */
type Shortcut = {
  /** What the shortcut does, eg. "Edit mode". The key bar shows it */
  label: string
  /** Run when the user presses one of the shortcut's keys. It gets the event */
  run: (event: KeyboardEvent) => void
}

/**
 * Shortcuts by their keys, eg. `{ "/,$mod+k": search }`. A comma separates the
 * keys of one shortcut. `$mod` is ⌘ on Apple's platforms, Ctrl elsewhere
 */
type Shortcuts = Readonly<Record<string, Shortcut>>

/** A shortcut as the provider lists it, eg. for the key bar */
type ShortcutEntry = Shortcut & {
  /** The keys that run it, eg. `["/", "ctrl+k"]` */
  keys: readonly string[]
  /** The path of its layer, eg. `workspace.settings`, or `base` */
  layer: string
}

export type { Shortcut, ShortcutEntry, Shortcuts }
