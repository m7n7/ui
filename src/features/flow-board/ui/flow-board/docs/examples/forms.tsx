import { Field, TextInput } from "@mtnt/ui"
import {
  FlowBoard,
  FlowBoardProvider,
  FlowNode,
  reduceFlowBoard,
  toFlowBoardState,
} from "@mtnt/ui/flow-board"
import type { NodeFormProps, NodeProps } from "@mtnt/ui/flow-board"
import { useReducer } from "react"
import type { FC } from "react"

type TextData = { text: string }

const TextNode: FC<NodeProps<TextData>> = ({ id, data }) => (
  <FlowNode title={id}>
    <p>{data.text}</p>
  </FlowNode>
)

const TextForm: FC<NodeFormProps<TextData>> = ({ data, onChange }) => (
  <Field label="Text">
    <TextInput
      value={data.text}
      onChange={event => {
        onChange({ text: event.target.value })
      }}
    />
  </Field>
)

const NODE_TYPES = { text: TextNode }
const NODE_FORMS = { text: TextForm }

const NODES = [
  {
    id: "greeting",
    type: "text",
    position: { x: 4, y: 2 },
    data: { text: "Hello, board" },
  },
]

const Forms: FC = () => {
  const [state, dispatch] = useReducer(
    reduceFlowBoard,
    { nodes: NODES, edges: [] },
    toFlowBoardState
  )

  return (
    <FlowBoardProvider
      state={state}
      onAction={dispatch}
      nodeTypes={NODE_TYPES}
      nodeForms={NODE_FORMS}>
      <FlowBoard aria-label="Edit a node" />
    </FlowBoardProvider>
  )
}

export { Forms }
