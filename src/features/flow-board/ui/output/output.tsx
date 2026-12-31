import type { FC } from "react"

import type { PortSide } from "../../types.js"
import type { JSONSchema } from "../../utils/schema.js"
import { Port } from "../port/port.js"

type OutputProps = {
  /** Its name, next to its port. Unique among the outputs of the node */
  name: string
  /**
   * What the output gives. The board compares it with the schema of the input. A schema
   * the user saves in the drawer replaces it, from the node's `variables`
   */
  schema: JSONSchema
  /**
   * The line of the node's frame its port sits on. An edge moves it, when the board has
   * `hasAutoSides` or the user picks another side
   *
   * @default "right"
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
 * An output that every node of a type has: a port on the right line of the node's
 * frame, and its name. `side` moves both to the left. It feeds any number of inputs.
 *
 * Drag from it to an input to connect them, or click one and then the other. An edge
 * follows the pointer in between. Each port that takes the edge turns green, and the
 * others dim.
 *
 * The port shows the type of the schema: `T` is a string, `#` a number, a switch
 * a boolean, bars an array, braces an object, and a disc any type. A hover shows
 * the schema as a TypeScript type, and the start of the last value in a second tab.
 * A double click, or F2, opens the schema in a drawer.
 *
 * @throws {Error} Outside a node of a `FlowBoard`
 *
 * @example
 * <Output name="rows" schema={{ type: "array" }} />
 *
 * @see {@link Input} for the other end of an edge
 * @see {@link Variables} for the inputs and outputs a user adds and removes
 */
const Output: FC<OutputProps> = ({ name, schema, side, hasLabel }) => (
  <Port
    kind="outputs"
    name={name}
    schema={schema}
    hasMany={false}
    portSide={side}
    hasLabel={hasLabel}
  />
)

Output.displayName = "MTNTFlowOutput"

export { Output }
export type { OutputProps }
