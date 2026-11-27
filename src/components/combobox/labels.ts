/** The strings Combobox renders */
type ComboboxLabels = {
  /** Names the arrow that opens the list, for screen readers */
  trigger: string
  /** Shows in the list while no item matches the text */
  empty: string
}

/** The English defaults of ComboboxLabels */
const COMBOBOX_LABELS: ComboboxLabels = {
  trigger: "Open list",
  empty: "No match",
}

export { COMBOBOX_LABELS }
export type { ComboboxLabels }
