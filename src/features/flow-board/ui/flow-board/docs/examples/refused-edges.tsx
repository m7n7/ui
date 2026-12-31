import {
  FlowBoard,
  FlowBoardProvider,
  FlowNode,
  Input,
  Output,
  reduceFlowBoard,
  toFlowBoardState,
} from "@mtnt/ui/flow-board"
import type { JSONSchema, NodeProps } from "@mtnt/ui/flow-board"
import { useReducer } from "react"
import type { FC } from "react"

const toRowsSchema = (bid: JSONSchema): JSONSchema => ({
  type: "array",
  items: { type: "object", properties: { bid }, required: ["bid"] },
})

const TEXT_ROWS = toRowsSchema({ type: "string" })
const NUMBER_ROWS = toRowsSchema({ type: "number" })

const CsvNode: FC<NodeProps> = () => (
  <FlowNode title="csv file">
    <Output name="rows" schema={TEXT_ROWS} />
  </FlowNode>
)

const TableNode: FC<NodeProps> = () => (
  <FlowNode title="table">
    <Output name="rows" schema={NUMBER_ROWS} />
  </FlowNode>
)

const FilterNode: FC<NodeProps> = () => (
  <FlowNode title="filter">
    <Output name="kept" schema={NUMBER_ROWS} />
    <Input name="rows" schema={NUMBER_ROWS} />
  </FlowNode>
)

const NODE_TYPES = { csv: CsvNode, table: TableNode, filter: FilterNode }

const NODES = [
  { id: "csv", type: "csv", position: { x: 4, y: 2 }, data: {} },
  { id: "table", type: "table", position: { x: 4, y: 10 }, data: {} },
  { id: "first", type: "filter", position: { x: 46, y: 10 }, data: {} },
  { id: "second", type: "filter", position: { x: 46, y: 2 }, data: {} },
]

const EDGES = [
  {
    from: "table",
    output: "rows",
    to: "first",
    input: "rows",
  },
]

const RefusedEdges: FC = () => {
  const [state, dispatch] = useReducer(
    reduceFlowBoard,
    { nodes: NODES, edges: EDGES },
    toFlowBoardState
  )

  return (
    <FlowBoardProvider state={state} onAction={dispatch} nodeTypes={NODE_TYPES}>
      <FlowBoard aria-label="Refused edges" />
    </FlowBoardProvider>
  )
}

export { RefusedEdges }
