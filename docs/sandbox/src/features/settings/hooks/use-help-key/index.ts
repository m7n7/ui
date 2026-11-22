import { useShortcut } from "@self/hooks/use-shortcut/index.ts"

const isHelpKey = (event: KeyboardEvent): boolean =>
  (event.key === "?" || event.key === "F1") &&
  !event.ctrlKey &&
  !event.metaKey &&
  !event.altKey

/**
 * Call `onPress` when the user presses a help key, `?` or F1, outside a text
 * field. It stops the browser's own F1 help.
 *
 * @example
 * useHelpKey(() => {
 *   setIsDialogOpen(true)
 * })
 */
const useHelpKey = (onPress: () => void) => {
  useShortcut(isHelpKey, onPress)
}

export { useHelpKey }
