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

const ID = { type: "string" } as const

/** Its row shows the name of the column, so the port shows no name */
const UsersNode: FC<NodeProps> = () => (
  <FlowNode title="users">
    <div className="flex gap-1">
      <Output name="id" schema={ID} hasLabel={false} />
      <span className="flex-1">id</span>
    </div>
    <div className="flex gap-1">
      <Input name="invited_by" schema={ID} hasLabel={false} />
      <span className="flex-1">invited_by</span>
    </div>
  </FlowNode>
)

const UserFilesNode: FC<NodeProps> = ({ id }) => (
  <FlowNode title={id}>
    <div className="flex gap-1">
      <Input name="user_id" schema={ID} hasLabel={false} />
      <span className="flex-1">user_id</span>
    </div>
  </FlowNode>
)

const NODE_TYPES = { users: UsersNode, userFiles: UserFilesNode }

const NODES = [
  { id: "users", type: "users", position: { x: 44, y: 2 }, data: {} },
  { id: "sessions", type: "userFiles", position: { x: 2, y: 4 }, data: {} },
  { id: "invoices", type: "userFiles", position: { x: 86, y: 4 }, data: {} },
  { id: "avatars", type: "userFiles", position: { x: 48, y: 14 }, data: {} },
]

const EDGES = [
  { from: "users", output: "id", to: "sessions", input: "user_id" },
  { from: "users", output: "id", to: "invoices", input: "user_id" },
  { from: "users", output: "id", to: "avatars", input: "user_id" },
  { from: "users", output: "id", to: "users", input: "invited_by" },
]

const AutoSides: FC = () => {
  const [state, dispatch] = useReducer(
    reduceFlowBoard,
    { nodes: NODES, edges: EDGES, hasAutoSides: true },
    toFlowBoardState
  )

  return (
    <FlowBoardProvider
      state={state}
      onAction={dispatch}
      nodeTypes={NODE_TYPES}
      canConnect={false}>
      <FlowBoard aria-label="Automatic sides">
        <FlowBoardToolbar />
      </FlowBoard>
    </FlowBoardProvider>
  )
}

export { AutoSides }
