import { DescriptionList } from "@mtnt/ui"
import {
  FlowBoard,
  FlowBoardProvider,
  FlowNode,
  Input,
  Output,
  reduceFlowBoard,
  toFlowBoardState,
} from "@mtnt/ui/flow-board"
import type {
  JSONSchema,
  NodeInputs,
  NodeProps,
  NodeRun,
} from "@mtnt/ui/flow-board"
import { useReducer } from "react"
import type { FC } from "react"

const DEGREES: JSONSchema = { type: "number" }

const CityNode: FC<NodeProps> = ({ id }) => (
  <FlowNode title={id} columns={26}>
    <Output name="degrees" schema={DEGREES} />
  </FlowNode>
)

/** Lists the nodes that feed an input, each with its value */
const toItems = (input: NodeInputs[string] = {}) =>
  Object.entries(input).map(([nodeId, degrees]) => ({
    term: nodeId,
    details: `${String(degrees)}°`,
  }))

const CompareNode: FC<NodeProps> = ({ inputs }) => (
  <FlowNode title="compare cities" columns={26}>
    <Input name="cities" schema={DEGREES} hasMany={true} />
    <DescriptionList items={toItems(inputs["cities"])} />
  </FlowNode>
)

const ShowNode: FC<NodeProps> = ({ inputs }) => (
  <FlowNode title="show a city" columns={26}>
    <Input name="city" schema={DEGREES} />
    <DescriptionList items={toItems(inputs["city"])} />
  </FlowNode>
)

const NODE_TYPES = { city: CityNode, compare: CompareNode, show: ShowNode }

const NODES = [
  { id: "amsterdam", type: "city", position: { x: 4, y: 2 }, data: {} },
  { id: "bucharest", type: "city", position: { x: 4, y: 9 }, data: {} },
  { id: "tokyo", type: "city", position: { x: 4, y: 16 }, data: {} },
  { id: "compare", type: "compare", position: { x: 46, y: 2 }, data: {} },
  { id: "show", type: "show", position: { x: 46, y: 14 }, data: {} },
]

const EDGES = [
  { from: "amsterdam", to: "compare", input: "cities" },
  { from: "bucharest", to: "compare", input: "cities" },
  { from: "tokyo", to: "show", input: "city" },
].map(edge => ({ ...edge, output: "degrees" }))

const RUNS: Readonly<Record<string, NodeRun>> = {
  amsterdam: { status: "done", outputs: { degrees: 6 } },
  bucharest: { status: "done", outputs: { degrees: -2 } },
  tokyo: { status: "done", outputs: { degrees: 11 } },
}

const ManyNodes: FC = () => {
  const [state, dispatch] = useReducer(
    reduceFlowBoard,
    { nodes: NODES, edges: EDGES },
    toFlowBoardState
  )

  return (
    <FlowBoardProvider
      state={state}
      onAction={dispatch}
      nodeTypes={NODE_TYPES}
      runs={RUNS}>
      <FlowBoard aria-label="Several nodes into one input" />
    </FlowBoardProvider>
  )
}

export { ManyNodes }
