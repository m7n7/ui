import { read } from "@asd14/m/object"
import type {
  FlowBoardEdge,
  FlowBoardNode,
  NodeInputs,
  NodeRun,
} from "@mtnt/ui/flow-board"

import { SAMPLE_HOLIDAYS, SAMPLE_QUOTES } from "./sample-data.ts"
import { loadCode } from "../../../../flow-node/docs/examples/node-types/code-module.ts"
import type { ComputeTools } from "../../../../flow-node/docs/examples/node-types/code-module.ts"
import { isRow } from "../../../../flow-node/docs/examples/node-types/rows.ts"

type Values = Readonly<Record<string, unknown>>

/** What each node type gives, from its data and its inputs */
type NodeRunner = (data: Values, inputs: NodeInputs) => Promise<Values> | Values

/** Stands in for the API: it has one page */
const fetchSample: ComputeTools["fetch"] = url => {
  if (url !== "/holidays") {
    return Promise.reject(new Error(`404 Not Found: ${url}`))
  }

  return Promise.resolve(Response.json(SAMPLE_HOLIDAYS))
}

const RUNNERS: Readonly<Record<string, NodeRunner>> = {
  data: ({ source }) => {
    if (source !== "quotes") throw new Error(`No table "${String(source)}"`)
    return { rows: SAMPLE_QUOTES }
  },
  settings: ({ entry, exit, commission }) => ({
    settings: { entry, exit, commission: Number(commission) },
  }),
  compute: async ({ code }, inputs) => {
    const { compute } = await loadCode(String(code))
    const outputs = await compute(inputs, { fetch: fetchSample })
    if (!isRow(outputs)) {
      throw new TypeError("Return an object with a value for each output")
    }

    return outputs
  },
}

/** Run one node, once every node before it is done */
const runNode = async (
  { id, type, data }: FlowBoardNode,
  {
    edges,
    getRun,
  }: {
    edges: readonly FlowBoardEdge[]
    getRun: (nodeId: string) => Promise<NodeRun>
  }
): Promise<NodeRun> => {
  // A Map takes any name, eg. `constructor`, which every object already has
  const inputs = new Map<string, NodeInputs[string]>()

  for (const { from, output, to, input } of edges) {
    if (to !== id) continue

    const run = await getRun(from)
    if (run.status !== "done") return { status: "waiting" }

    inputs.set(input, {
      ...inputs.get(input),
      [from]: read(output, run.outputs ?? {}),
    })
  }

  const start = performance.now()
  try {
    const run = read(type, RUNNERS)
    const outputs = (await run?.({ ...data }, Object.fromEntries(inputs))) ?? {}
    return { status: "done", outputs, duration: performance.now() - start }
  } catch (error) {
    return { status: "failed", errors: [String(error)] }
  }
}

/** Run a flow, and return a run per node. It stands in for the app's backend. */
const runFlow = async (
  nodes: readonly FlowBoardNode[],
  edges: readonly FlowBoardEdge[]
): Promise<Record<string, NodeRun>> => {
  const runs = new Map<string, Promise<NodeRun>>()

  // Several nodes may wait for the same one, which runs once
  const getRun = (nodeId: string): Promise<NodeRun> => {
    const node = nodes.find(item => item.id === nodeId)
    if (node === undefined) return Promise.resolve({ status: "waiting" })

    const run = runs.get(nodeId) ?? runNode(node, { edges, getRun })
    runs.set(nodeId, run)

    return run
  }

  return Object.fromEntries(
    await Promise.all(
      nodes.map(async ({ id }) => [id, await getRun(id)] as const)
    )
  )
}

export { runFlow }
