import {
  FlowBoard,
  FlowBoardProvider,
  FlowBoardToolbar,
  FlowNode,
  Input,
  Output,
  reduceFlowBoard,
  toFlowBoardState,
} from "@mtnt/ui/flow-board"
import type { NodeProps } from "@mtnt/ui/flow-board"
import { useReducer } from "react"
import type { FC } from "react"

const TEXT = { type: "string" } as const

const StepNode: FC<NodeProps> = ({ id }) => (
  <FlowNode title={id} columns={18}>
    <Input name="in" schema={TEXT} hasMany={true} />
    <Output name="out" schema={TEXT} />
  </FlowNode>
)

const NODE_TYPES = { step: StepNode }

const NODES = [
  { id: "read", type: "step", position: { x: -30, y: -6 }, data: {} },
  { id: "translate", type: "step", position: { x: 30, y: 2 }, data: {} },
  { id: "publish", type: "step", position: { x: 96, y: 12 }, data: {} },
]

const EDGES = [
  { from: "read", to: "translate" },
  { from: "translate", to: "publish" },
].map(edge => ({ ...edge, output: "out", input: "in" }))

const CameraExample: FC = () => {
  const [state, dispatch] = useReducer(
    reduceFlowBoard,
    { nodes: NODES, edges: EDGES },
    toFlowBoardState
  )

  return (
    <FlowBoardProvider state={state} onAction={dispatch} nodeTypes={NODE_TYPES}>
      <FlowBoard aria-label="Pan and zoom">
        <FlowBoardToolbar />
      </FlowBoard>
    </FlowBoardProvider>
  )
}

export { CameraExample }
