import type { FC } from "react"

import type { PortSide } from "../../types.js"
import type { JSONSchema } from "../../utils/schema.js"
import { Port } from "../port/port.js"

type InputProps = {
  /** Its name, next to its port. Unique among the inputs of the node */
  name: string
  /**
   * What the input takes from each node. The board compares it with the schema of the
   * output. A schema the user saves in the drawer replaces it, from the node's
   * `variables`
   */
  schema: JSONSchema
  /**
   * Whether the input takes several nodes, with one edge from each
   *
   * @default false
   */
  hasMany?: boolean
  /**
   * The line of the node's frame its port sits on. An edge moves it, when the board has
   * `hasAutoSides` or the user picks another side
   *
   * @default "left"
   */
  side?: PortSide
  /**
   * Whether its name shows next to its port. Leave it out where the node shows the name
   * already, in a row with `flex gap-1` where one item takes the free space with `flex-1`.
   * Without its name, it can have a port on both sides, for edges that end at both
   *
   * @default true
   */
  hasLabel?: boolean
}

/**
 * An input that every node of a type has: a port on the left line of the node's frame,
 * and its name. `side` moves both to the right.
 *
 * Its port, its hover and its double click work as those of an `Output`.
 *
 * @throws {Error} Outside a node of a `FlowBoard`
 *
 * @example
 * <Input name="prices" schema={{ type: "number" }} hasMany={true} />
 *
 * @see {@link Output} for the other end of an edge
 * @see {@link Variables} for the inputs and outputs a user adds and removes
 */
const Input: FC<InputProps> = ({
  name,
  schema,
  hasMany = false,
  side,
  hasLabel,
}) => (
  <Port
    kind="inputs"
    name={name}
    schema={schema}
    hasMany={hasMany}
    portSide={side}
    hasLabel={hasLabel}
  />
)

Input.displayName = "MTNTFlowInput"

export { Input }
export type { InputProps }
