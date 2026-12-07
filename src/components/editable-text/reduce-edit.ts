/**
 * An edit in progress: what the user typed over the value, and the value it
 * started from. EditableText keeps `undefined` while it shows the value
 */
type Edit = {
  /** The value when the user typed the first character */
  base: string
  /** What the user typed. Without it, the field shows the value */
  draft?: string
  /** The user opened the diff of a conflict */
  isDiffShown?: boolean
}

type EditAction =
  | { type: "open"; value: string }
  | { type: "type"; text: string; value: string }
  | { type: "keepMine"; value: string }
  | { type: "takeTheirs"; value: string }
  | { type: "toggleDiff" }
  | { type: "close" }

/**
 * Apply an action of the user to an edit. Each action that reads the value
 * takes the one the render showed.
 *
 * @example
 * const edit = reduceEdit({ base: "Ada" }, { type: "type", text: "Ada L", value: "Ada" })
 * // => { base: "Ada", draft: "Ada L" }
 */
const reduceEdit = (
  edit: Edit | undefined,
  action: EditAction
): Edit | undefined => {
  if (action.type === "open") {
    return { base: action.value }
  }

  if (edit === undefined || action.type === "close") {
    return undefined
  }

  switch (action.type) {
    case "type": {
      // Before the first character, the field follows the value, so the
      // draft starts from the value the user saw
      const base = edit.draft === undefined ? action.value : edit.base

      return { ...edit, base, draft: action.text }
    }
    case "keepMine": {
      return { ...edit, base: action.value, isDiffShown: false }
    }
    case "takeTheirs": {
      return { base: action.value }
    }
    case "toggleDiff": {
      return { ...edit, isDiffShown: edit.isDiffShown !== true }
    }
  }
}

/**
 * Check if the value changed since the user started the draft. Saving the
 * draft then would overwrite a change the user has not seen.
 *
 * @example
 * isConflict({ base: "Ada", draft: "Ada L" }, "Ada Byron") // => true
 * isConflict({ base: "Ada" }, "Ada Byron") // => false
 */
const isConflict = (
  edit: Edit | undefined,
  value: string
): edit is Edit & { draft: string } =>
  edit?.draft !== undefined && edit.base !== value

export { isConflict, reduceEdit }
export type { Edit, EditAction }
