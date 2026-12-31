import type { JSONSchema, NodeInputs } from "@mtnt/ui/flow-board"

type Row = Readonly<Record<string, unknown>>

/** The schema of any table: a list of objects */
const ANY_ROWS: JSONSchema = { type: "array", items: { type: "object" } }

const isRow = (value: unknown): value is Row =>
  typeof value === "object" && value !== null

/** Convert an input to the rows of every node that feeds it */
const toRows = (input: NodeInputs[string] = {}): Row[] =>
  Object.values(input).flat().filter(isRow)

export { ANY_ROWS, isRow, toRows }
export type { Row }
