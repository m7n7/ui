/** The strings EditableText renders */
type EditableTextLabels = {
  /** The pencil button, before the field's label, eg. "Edit Name" */
  edit: string
  /** The title of the warning, when the value changes during an edit */
  conflict: string
  /** Before the new value, while the diff is hidden */
  theirs: string
  /** The button that keeps the draft over the new value */
  keepMine: string
  /** The button that drops the draft for the new value */
  takeTheirs: string
  /** The button that opens the diff */
  showDiff: string
  /** The button that closes the diff */
  hideDiff: string
}

/** The English defaults of EditableTextLabels */
const EDITABLE_TEXT_LABELS: EditableTextLabels = {
  edit: "Edit",
  conflict: "Changed while you edited",
  theirs: "Now",
  keepMine: "Keep mine",
  takeTheirs: "Take theirs",
  showDiff: "Show diff",
  hideDiff: "Hide diff",
}

export { EDITABLE_TEXT_LABELS }
export type { EditableTextLabels }
