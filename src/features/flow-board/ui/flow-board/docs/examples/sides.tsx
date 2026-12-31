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

const ID = { type: "string" } as const

const UsersNode: FC<NodeProps> = () => (
  <FlowNode title="users">
    <Output name="id" schema={ID} />
    <Output name="email" schema={ID} side="left" />
  </FlowNode>
)

const InvitesNode: FC<NodeProps> = () => (
  <FlowNode title="invites">
    <Input name="email" schema={ID} side="right" />
  </FlowNode>
)

/** The row shows the name of the column, so its port shows no name */
const SessionsNode: FC<NodeProps> = () => (
  <FlowNode title="sessions">
    <div className="flex gap-1">
      <Input name="user_id" schema={ID} hasLabel={false} />
      <span className="flex-1">user_id</span>
      <span>uuid</span>
    </div>
  </FlowNode>
)

const NODE_TYPES = {
  users: UsersNode,
  invites: InvitesNode,
  sessions: SessionsNode,
}

const NODES = [
  { id: "invites", type: "invites", position: { x: 2, y: 8 }, data: {} },
  { id: "users", type: "users", position: { x: 44, y: 2 }, data: {} },
  { id: "sessions", type: "sessions", position: { x: 86, y: 8 }, data: {} },
]

const EDGES = [
  { from: "users", output: "id", to: "sessions", input: "user_id" },
  { from: "users", output: "email", to: "invites", input: "email" },
]

const Sides: FC = () => {
  const [state, dispatch] = useReducer(
    reduceFlowBoard,
    { nodes: NODES, edges: EDGES },
    toFlowBoardState
  )

  return (
    <FlowBoardProvider state={state} onAction={dispatch} nodeTypes={NODE_TYPES}>
      <FlowBoard aria-label="Ports on either side" />
    </FlowBoardProvider>
  )
}

export { Sides }
