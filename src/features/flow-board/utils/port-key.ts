import type { FlowBoardEdge, VariableKind } from "../types.js"

/** Escape the `/` in a part of a key, so two ports never share one */
const escapePart = (part: string): string =>
  part.replaceAll("%", "%25").replaceAll("/", "%2F")

/**
 * Format the key of the inputs, or of the outputs, of a node
 *
 * @example
 * formatKindKey("quotes", "outputs") // => "quotes/outputs"
 */
const formatKindKey = (nodeId: string, kind: VariableKind): string =>
  `${escapePart(nodeId)}/${kind}`

/**
 * Format the key of a port. An input and an output of one node may share a name
 *
 * @example
 * formatPortKey({ nodeId: "quotes", kind: "outputs", name: "rows" })
 * // => "quotes/outputs/rows"
 */
const formatPortKey = ({
  nodeId,
  kind,
  name,
}: {
  nodeId: string
  kind: VariableKind
  name: string
}): string => `${formatKindKey(nodeId, kind)}/${escapePart(name)}`

/**
 * Format the keys of the two ports an edge joins
 *
 * @example
 * formatEdgePortKeys({ from: "quotes", output: "rows", to: "gaps", input: "quotes" })
 * // => { from: "quotes/outputs/rows", to: "gaps/inputs/quotes" }
 */
const formatEdgePortKeys = ({
  from,
  output,
  to,
  input,
}: FlowBoardEdge): { from: string; to: string } => ({
  from: formatPortKey({ nodeId: from, kind: "outputs", name: output }),
  to: formatPortKey({ nodeId: to, kind: "inputs", name: input }),
})

export { formatEdgePortKeys, formatPortKey, formatKindKey }
