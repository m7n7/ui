import { parseKeys } from "./keys.js"
import type { ShortcutEntry, Shortcuts } from "../types.js"

/**
 * List the shortcuts of one layer, each with its keys and the layer's path.
 *
 * @example
 * toShortcutEntries({ "?,F1": settings }, { layer: "base" })
 * // => [{ ...settings, keys: ["?", "F1"], layer: "base" }]
 */
const toShortcutEntries = (
  shortcuts: Shortcuts,
  { layer, isApple = false }: { layer: string; isApple?: boolean }
): ShortcutEntry[] =>
  Object.entries(shortcuts).map(([keys, shortcut]) => ({
    ...shortcut,
    keys: parseKeys(keys, { isApple }),
    layer,
  }))

/**
 * Find a key that two shortcuts of one layer bind, eg. `e` in `e` and `e,E`.
 *
 * @example
 * findDuplicateKey([{ e: edit }, { "e,E": exit }])
 * // => { key: "e", labels: ["Edit mode", "Exit"] }
 */
const findDuplicateKey = (
  sets: readonly Shortcuts[],
  { isApple = false }: { isApple?: boolean } = {}
): { key: string; labels: [string, string] } | undefined => {
  const seen = new Map<string, string>()

  for (const [keys, { label }] of sets.flatMap(set => Object.entries(set))) {
    for (const key of parseKeys(keys, { isApple })) {
      const earlierLabel = seen.get(key)

      if (earlierLabel !== undefined) {
        return { key, labels: [earlierLabel, label] }
      }

      seen.set(key, label)
    }
  }

  return undefined
}

/**
 * List what the user can press: the active layer's shortcuts, then base's
 * whose keys the active layer does not use.
 *
 * @example
 * toActiveEntries(
 *   [{ keys: ["?"], label: "Layer help", layer: "workspace", run }],
 *   [{ keys: ["?", "F1"], label: "Settings", layer: "base", run }]
 * )
 * // => [{ keys: ["?"], label: "Layer help", … }, { keys: ["F1"], label: "Settings", … }]
 */
const toActiveEntries = (
  active: readonly ShortcutEntry[],
  base: readonly ShortcutEntry[]
): ShortcutEntry[] => {
  const activeKeys = new Set(active.flatMap(entry => entry.keys))

  return [
    ...active,
    ...base
      .map(entry => ({
        ...entry,
        keys: entry.keys.filter(key => !activeKeys.has(key)),
      }))
      .filter(entry => entry.keys.length !== 0),
  ]
}

export { findDuplicateKey, toActiveEntries, toShortcutEntries }
