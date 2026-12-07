import type { Shortcuts } from "../../keyboard/types.js"
import { ISO_KEYS } from "../keys.js"
import type { IsoWorkspaceLabels } from "../labels.js"
import type { IsoMode } from "../types.js"

type ToSceneShortcutsFn = (props: {
  mode: IsoMode
  /** Whether a block is selected, so `Esc` has a selection to clear */
  hasSelection: boolean
  labels: IsoWorkspaceLabels
  /** Switch the mode. Without it, `e` and `Esc` in edit mode stay unbound */
  onModeChange?: (mode: IsoMode) => void
  /** Clear the selection. Without it, `Esc` in normal mode stays unbound */
  onClearSelection?: () => void
  /** Delete the block under the pointer. Without it, `x` stays unbound */
  onDelete?: () => void
  /** Take the camera home */
  onHome: () => void
  /** Show the keys. Without it, `?` stays unbound */
  onKeys?: () => void
}) => Shortcuts

/**
 * List the keys a scene binds now: only those that do something in its mode,
 * with a handler to run.
 *
 * | Key   | Normal mode                 | Edit mode   |
 * | :---- | :-------------------------- | :---------- |
 * | `e`   | edit mode                   | -           |
 * | `Esc` | clears a selection, if any  | normal mode |
 * | `x`   | -                           | deletes     |
 * | `0`   | home                        | home        |
 * | `?`   | the keys                    | the keys    |
 *
 * @example
 * Object.keys(toSceneShortcuts({ mode: "normal", hasSelection: false, labels, onModeChange, onHome }))
 * // => ["e", "0"]
 */
const toSceneShortcuts: ToSceneShortcutsFn = ({
  mode,
  hasSelection,
  labels,
  onModeChange,
  onClearSelection,
  onDelete,
  onHome,
  onKeys,
}) => {
  const isEdit = mode === "edit"

  return {
    ...(!isEdit && onModeChange !== undefined
      ? {
          [ISO_KEYS.edit.binding]: {
            label: labels[ISO_KEYS.edit.name],
            run: () => {
              onModeChange("edit")
            },
          },
        }
      : {}),
    ...(isEdit && onModeChange !== undefined
      ? {
          [ISO_KEYS.normal.binding]: {
            label: labels[ISO_KEYS.normal.name],
            run: () => {
              onModeChange("normal")
            },
          },
        }
      : {}),
    ...(!isEdit && hasSelection && onClearSelection !== undefined
      ? {
          [ISO_KEYS.normal.binding]: {
            label: labels.clearSelection,
            run: onClearSelection,
          },
        }
      : {}),
    ...(isEdit && onDelete !== undefined
      ? {
          [ISO_KEYS.delete.binding]: {
            label: labels[ISO_KEYS.delete.name],
            run: onDelete,
          },
        }
      : {}),
    [ISO_KEYS.home.binding]: {
      label: labels[ISO_KEYS.home.name],
      run: onHome,
    },
    ...(onKeys === undefined
      ? {}
      : {
          [ISO_KEYS.help.binding]: {
            label: labels[ISO_KEYS.help.name],
            run: onKeys,
          },
        }),
  }
}

export { toSceneShortcuts }
