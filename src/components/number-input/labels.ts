/** The strings NumberInput renders */
type NumberInputLabels = {
  /** Names the button on the right that adds one step, for screen readers */
  increment: string
  /** Names the button on the left that subtracts one step, for screen readers */
  decrement: string
}

/** The English defaults of NumberInputLabels */
const NUMBER_INPUT_LABELS: NumberInputLabels = {
  increment: "Increase",
  decrement: "Decrease",
}

export { NUMBER_INPUT_LABELS }
export type { NumberInputLabels }
