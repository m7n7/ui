import {
  FlowBoard,
  FlowBoardProvider,
  FlowNode,
  Input,
  Output,
  reduceFlowBoard,
  toFlowBoardState,
} from "@mtnt/ui/flow-board"
import type { NodeProps } from "@mtnt/ui/flow-board"
import { useReducer } from "react"
import type { FC } from "react"

const QUOTES = { type: "array", items: { type: "number" } } as const

const QuotesNode: FC<NodeProps> = () => (
  <FlowNode title="quotes">
    <Output name="prices" schema={QUOTES} />
  </FlowNode>
)

const MeanNode: FC<NodeProps> = () => (
  <FlowNode title="mean">
    <Input name="numbers" schema={QUOTES} />
  </FlowNode>
)

// Outside of the component, so each render passes the same components
const NODE_TYPES = { quotes: QuotesNode, mean: MeanNode }

const NODES = [
  { id: "quotes", type: "quotes", position: { x: 4, y: 2 }, data: {} },
  { id: "mean", type: "mean", position: { x: 46, y: 6 }, data: {} },
]

const EDGES = [
  {
    from: "quotes",
    output: "prices",
    to: "mean",
    input: "numbers",
  },
]

const TwoNodes: FC = () => {
  const [state, dispatch] = useReducer(
    reduceFlowBoard,
    { nodes: NODES, edges: EDGES },
    toFlowBoardState
  )

  return (
    <FlowBoardProvider state={state} onAction={dispatch} nodeTypes={NODE_TYPES}>
      <FlowBoard aria-label="Two nodes and an edge" />
    </FlowBoardProvider>
  )
}

export { TwoNodes }
