import { Checkbox } from "@mtnt/ui"
import {
  FlowBoard,
  FlowBoardProvider,
  FlowNode,
  Input,
  Output,
  reduceFlowBoard,
  toFlowBoardState,
  useFlowBoard,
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
  { id: "read", type: "step", position: { x: 4, y: 2 }, data: {} },
  { id: "translate", type: "step", position: { x: 30, y: 2 }, data: {} },
  { id: "publish", type: "step", position: { x: 56, y: 2 }, data: {} },
  { id: "count", type: "step", position: { x: 30, y: 9 }, data: {} },
  { id: "report", type: "step", position: { x: 56, y: 9 }, data: {} },
]

const EDGES = [
  { from: "read", to: "translate" },
  { from: "translate", to: "publish" },
  { from: "read", to: "count" },
  { from: "count", to: "report" },
].map(edge => ({ ...edge, output: "out", input: "in" }))

const Toolbar: FC = () => {
  const { state, dispatch } = useFlowBoard()

  return (
    <Checkbox
      isChecked={state.isSelectionIsolated}
      onChange={isIsolated => {
        dispatch({ type: "setSelectionIsolated", isIsolated })
      }}>
      Mute the unrelated nodes
    </Checkbox>
  )
}

const ToolbarExample: FC = () => {
  const [state, dispatch] = useReducer(
    reduceFlowBoard,
    {
      nodes: NODES,
      edges: EDGES,
      selection: { type: "node", nodeId: "translate" },
      isSelectionIsolated: true,
    },
    toFlowBoardState
  )

  return (
    <FlowBoardProvider state={state} onAction={dispatch} nodeTypes={NODE_TYPES}>
      <div className="flex flex-col gap-1">
        <Toolbar />
        <FlowBoard aria-label="Mute the unrelated nodes" />
      </div>
    </FlowBoardProvider>
  )
}

export { ToolbarExample }
