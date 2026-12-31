import { isSameEdge } from "./connection.js"
import { walkEdges } from "./walk.js"
import type { FlowBoardState } from "../flow-board.reducer.js"
import type { FlowBoardEdge } from "../types.js"

type MutedParts = {
  mutedNodeIds: ReadonlySet<string>
  mutedEdges: ReadonlySet<FlowBoardEdge>
}

const NOTHING_MUTED: MutedParts = {
  mutedNodeIds: new Set(),
  mutedEdges: new Set(),
}

/**
 * Find the nodes and the edges no data flows through on its way to the selected
 * node, or from it. Without a selection, nothing is muted.
 *
 * @example
 * // quotes -> gaps -> trades, and news -> summary
 * findMutedParts(state).mutedNodeIds
 * // => Set { "news", "summary" }, while "gaps" is selected
 */
const findMutedParts = ({
  nodes,
  edges,
  selection,
  isSelectionIsolated,
}: Pick<
  FlowBoardState,
  "edges" | "isSelectionIsolated" | "nodes" | "selection"
>): MutedParts => {
  if (!isSelectionIsolated || selection === undefined) return NOTHING_MUTED

  const [first, last] =
    selection.type === "node"
      ? [selection.nodeId, selection.nodeId]
      : [selection.edge.from, selection.edge.to]
  const before = walkEdges(edges, { from: first, direction: "before" })
  const after = walkEdges(edges, { from: last, direction: "after" })

  // An edge that skips the selected node is muted, even between two related nodes
  const isRelated = (edge: FlowBoardEdge): boolean =>
    before.has(edge.to) ||
    after.has(edge.from) ||
    (selection.type === "edge" && isSameEdge(selection.edge, edge))

  return {
    mutedNodeIds: new Set(
      nodes.map(({ id }) => id).filter(id => !before.has(id) && !after.has(id))
    ),
    mutedEdges: new Set(edges.filter(edge => !isRelated(edge))),
  }
}

export { findMutedParts }
export type { MutedParts }
