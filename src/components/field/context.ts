import { createContext } from "react"

/** Where a Field puts its label: above the control, or left of it */
type FieldOrientation = "vertical" | "horizontal"

/**
 * The height of a Field's control, as Button's sizes: 1, 2 or 3 rows. A
 * horizontal Field centers its label in the first rows of the control
 */
type FieldSize = "sm" | "md" | "lg"

/**
 * What a `Form` or a `FieldGroup` sets for the Fields and groups inside it,
 * `undefined` outside both
 */
const FieldLayoutContext = createContext<
  { orientation: FieldOrientation; size: FieldSize } | undefined
>(undefined)

export { FieldLayoutContext }
export type { FieldOrientation, FieldSize }
