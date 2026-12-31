import type { FlowBoardEdge } from "../types.js"

/**
 * Walk the edges from one node, and collect each node on the way, itself too.
 *
 * @example
 * walkEdges(edges, { from: "gaps", direction: "before" })
 * // => Set { "gaps", "quotes" }
 */
const walkEdges = (
  edges: readonly FlowBoardEdge[],
  { from, direction }: { from: string; direction: "after" | "before" }
): ReadonlySet<string> => {
  const [start, end] =
    direction === "after"
      ? (["from", "to"] as const)
      : (["to", "from"] as const)
  const visited = new Set([from])

  // A Set iterates over what the loop adds to it
  for (const nodeId of visited) {
    for (const edge of edges) {
      if (edge[start] === nodeId) visited.add(edge[end])
    }
  }

  return visited
}

export { walkEdges }
