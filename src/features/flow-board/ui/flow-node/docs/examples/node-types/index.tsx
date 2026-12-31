import {
  FlowBoard,
  FlowBoardProvider,
  reduceFlowBoard,
  toFlowBoardState,
} from "@mtnt/ui/flow-board"
import { useReducer } from "react"
import type { FC } from "react"

import { ComputeForm, ComputeNode } from "./compute-node.tsx"
import { CronForm, CronNode } from "./cron-node.tsx"
import { DataForm, DataNode } from "./data-node.tsx"
import { EDGES, NODES, RUNS } from "./flow.ts"
import css from "./index.module.css"
import { JevForm, JevNode } from "./jev-node.tsx"
import { LlmForm, LlmNode } from "./llm-node.tsx"
import { TextNode } from "./view-nodes.tsx"

const NODE_TYPES = {
  cron: CronNode,
  data: DataNode,
  compute: ComputeNode,
  jev: JevNode,
  llm: LlmNode,
  text: TextNode,
}

const NODE_FORMS = {
  cron: CronForm,
  data: DataForm,
  compute: ComputeForm,
  jev: JevForm,
  llm: LlmForm,
}

const NodeTypes: FC = () => {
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
      nodeForms={NODE_FORMS}
      runs={RUNS}>
      <FlowBoard className={css["board"]} aria-label="Node types" />
    </FlowBoardProvider>
  )
}

export { NodeTypes }
