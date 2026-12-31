import { read } from "@asd14/m/object"

import { formatEdgePortKeys } from "./port-key.js"
import { findSchemaMismatch } from "./schema.js"
import { walkEdges } from "./walk.js"
import type { BoardPort, FlowBoardEdge } from "../types.js"

/** The ports of a board, by the key of `formatPortKey` */
type Ports = Readonly<Record<string, BoardPort>>

/**
 * Format the two ends of an edge
 *
 * @example
 * formatEdge(edge) // => "quotes.rows to gaps.quotes"
 */
const formatEdge = ({ from, output, to, input }: FlowBoardEdge): string =>
  `${from}.${output} to ${to}.${input}`

/** Whether two edges join the same output to the same input */
const isSameEdge = (left: FlowBoardEdge, right: FlowBoardEdge): boolean =>
  left.from === right.from &&
  left.output === right.output &&
  left.to === right.to &&
  left.input === right.input

/** Find the port at each end of an edge. The first render has not measured them */
const findEdgePorts = (
  edge: FlowBoardEdge,
  ports: Ports
): { output: BoardPort | undefined; input: BoardPort | undefined } => {
  const { from, to } = formatEdgePortKeys(edge)

  return { output: read(from, ports), input: read(to, ports) }
}

/** Tell which of two ports is the output. Two of the same kind do not connect */
const toEnds = (
  first: BoardPort,
  second: BoardPort
): { output: BoardPort; input: BoardPort } | undefined => {
  if (first.kind === second.kind) return undefined

  return first.kind === "outputs"
    ? { output: first, input: second }
    : { output: second, input: first }
}

/**
 * Convert the two ports the user joined to an edge, whichever they picked first.
 * Two inputs, or two outputs, do not make an edge.
 */
const toEdge = (
  first: BoardPort,
  second: BoardPort
): FlowBoardEdge | undefined => {
  const ends = toEnds(first, second)

  return ends === undefined
    ? undefined
    : {
        from: ends.output.nodeId,
        output: ends.output.name,
        to: ends.input.nodeId,
        input: ends.input.name,
      }
}

/**
 * Find why an input takes no other edge, next to the ones it has. Its value has one
 * entry per node, so a node feeds an input once.
 *
 * @example
 * findTakenProblem(edge, { edges, hasMany: false })
 * // => "rows already has an edge"
 */
const findTakenProblem = (
  { from, to, input }: FlowBoardEdge,
  { edges, hasMany }: { edges: readonly FlowBoardEdge[]; hasMany: boolean }
): string | undefined => {
  const inputEdges = edges.filter(
    edge => edge.to === to && edge.input === input
  )
  if (inputEdges.length === 0) return undefined
  if (!hasMany) return `${input} already has an edge`

  return inputEdges.some(edge => edge.from === from)
    ? `${from} already feeds ${input}`
    : undefined
}

/**
 * Find why the board refuses an edge between two ports, or `undefined` when it takes
 * it.
 *
 * @example
 * findRefusal(rows, text, edges) // => "array, expected string"
 */
const findRefusal = (
  first: BoardPort,
  second: BoardPort,
  edges: readonly FlowBoardEdge[]
): string | undefined => {
  const ends = toEnds(first, second)
  const edge = toEdge(first, second)
  if (ends === undefined || edge === undefined) {
    return first.kind === "outputs"
      ? "Connect an output to an input"
      : "Connect an input to an output"
  }

  const { output, input } = ends
  const nodeIdsAfter = walkEdges(edges, { from: edge.to, direction: "after" })
  if (nodeIdsAfter.has(edge.from)) return "This edge closes a cycle"

  return (
    findTakenProblem(edge, { edges, hasMany: input.hasMany }) ??
    findSchemaMismatch(output.schema, input.schema)
  )
}

/**
 * Find why an edge the board already has no longer fits: a user or the app
 * changed the schema at one of its ends, or how many nodes its input takes. The
 * first edge into an input keeps its place.
 *
 * @example
 * findEdgeMismatch(edge, { ports, edges })
 * // => "[].bid: string, expected number"
 */
const findEdgeMismatch = (
  edge: FlowBoardEdge,
  { ports, edges }: { ports: Ports; edges: readonly FlowBoardEdge[] }
): string | undefined => {
  const { output, input } = findEdgePorts(edge, ports)

  return output === undefined || input === undefined
    ? undefined
    : (findTakenProblem(edge, {
        edges: edges.slice(
          0,
          edges.findIndex(item => isSameEdge(item, edge))
        ),
        hasMany: input.hasMany,
      }) ?? findSchemaMismatch(output.schema, input.schema))
}

export {
  findEdgeMismatch,
  findEdgePorts,
  findRefusal,
  formatEdge,
  isSameEdge,
  toEdge,
}
export type { Ports }
