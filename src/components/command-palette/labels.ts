/** The strings CommandPalette renders */
type CommandPaletteLabels = {
  /** Names the input, for screen readers */
  input: string
  /** Shows in the list while no item matches the query */
  empty: string
}

/** The English defaults of CommandPaletteLabels */
const COMMAND_PALETTE_LABELS: CommandPaletteLabels = {
  input: "Search",
  empty: "No match",
}

export { COMMAND_PALETTE_LABELS }
export type { CommandPaletteLabels }
