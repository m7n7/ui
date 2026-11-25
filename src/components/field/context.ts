import { createContext } from "react"

/** Where a Field puts its label: above the control, or left of it */
type FieldOrientation = "vertical" | "horizontal"

/** The orientation a `FieldGroup` sets for its Fields, `undefined` outside one */
const FieldGroupContext = createContext<FieldOrientation | undefined>(undefined)

export { FieldGroupContext }
export type { FieldOrientation }
