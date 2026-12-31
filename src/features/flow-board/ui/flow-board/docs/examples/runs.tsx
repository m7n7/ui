import {
  FlowBoard,
  FlowBoardProvider,
  FlowNode,
  Input,
  Output,
  reduceFlowBoard,
  toFlowBoardState,
} from "@mtnt/ui/flow-board"
import type { NodeProps, NodeRun } from "@mtnt/ui/flow-board"
import { useReducer, useState } from "react"
import type { FC } from "react"

const FetchNode: FC<NodeProps<{ url: string }>> = ({ data }) => (
  <FlowNode title="fetch">
    <Output name="body" schema={{ type: "string" }} />
    <p>{data.url}</p>
  </FlowNode>
)

const TextNode: FC<NodeProps> = ({ inputs }) => {
  // By the id of the node that gave it, eg. { hello: "Hello, board" }
  const [text] = Object.values(inputs["text"] ?? {})

  return (
    <FlowNode title="text" hasRunButton={false}>
      <Input name="text" schema={{ type: "string" }} />
      <p>{typeof text === "string" ? text : "Nothing yet"}</p>
    </FlowNode>
  )
}

const NODE_TYPES = { fetch: FetchNode, text: TextNode }

const NODES = [
  {
    id: "hello",
    type: "fetch",
    position: { x: 4, y: 2 },
    data: { url: "/hello" },
  },
  {
    id: "missing",
    type: "fetch",
    position: { x: 4, y: 12 },
    data: { url: "/missing" },
  },
  { id: "text", type: "text", position: { x: 46, y: 2 }, data: {} },
]

const EDGES = [
  {
    from: "hello",
    output: "body",
    to: "text",
    input: "text",
  },
]

/** Stands in for the app's backend: it takes a second, and has one page */
const requestRun = async (nodeId: string): Promise<NodeRun> => {
  await new Promise(resolve => {
    setTimeout(resolve, 1000)
  })

  return nodeId === "hello"
    ? { status: "done", outputs: { body: "Hello, board" }, duration: 1000 }
    : { status: "failed", errors: ["404 Not Found"], duration: 1000 }
}

const Runs: FC = () => {
  const [state, dispatch] = useReducer(
    reduceFlowBoard,
    { nodes: NODES, edges: EDGES },
    toFlowBoardState
  )
  const [runs, setRuns] = useState<Record<string, NodeRun>>({})

  const runNode = async (nodeId: string) => {
    setRuns(current => ({ ...current, [nodeId]: { status: "running" } }))
    const run = await requestRun(nodeId)
    setRuns(current => ({ ...current, [nodeId]: run }))
  }

  return (
    <FlowBoardProvider
      state={state}
      onAction={dispatch}
      nodeTypes={NODE_TYPES}
      runs={runs}
      onNodeRun={nodeId => {
        void runNode(nodeId)
      }}>
      <FlowBoard aria-label="Run a node" />
    </FlowBoardProvider>
  )
}

export { Runs }
