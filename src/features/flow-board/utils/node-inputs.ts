import { read } from "@asd14/m/object"
import type { FlowBoardEdge, NodeInputs, NodeRun } from "../types.js"

/**
 * Collect the inputs of each node, by the node's `id`, from the outputs of the last
 * runs.
 *
 * @example
 * toInputsByNode(edges, { quotes: { status: "done", outputs: { rows: [1] } } })
 * // => { gaps: { prices: { quotes: [1] } } }
 */
const toInputsByNode = (
  edges: readonly FlowBoardEdge[],
  runs: Readonly<Record<string, NodeRun>>
): Record<string, NodeInputs> => {
  // Maps take any id and any name, eg. `__proto__` or `constructor`
  const inputs = new Map<string, Map<string, Map<string, unknown>>>()

  for (const { from, output, to, input } of edges) {
    const value = read(output, read(from, runs)?.outputs ?? {})
    if (value === undefined) continue

    const nodeInputs = inputs.get(to) ?? new Map<string, Map<string, unknown>>()
    const inputValues = nodeInputs.get(input) ?? new Map<string, unknown>()

    inputs.set(to, nodeInputs.set(input, inputValues.set(from, value)))
  }

  return Object.fromEntries(
    [...inputs].map(([nodeId, nodeInputs]) => [
      nodeId,
      Object.fromEntries(
        [...nodeInputs].map(([name, values]) => [
          name,
          Object.fromEntries(values),
        ])
      ),
    ])
  )
}

export { toInputsByNode }
