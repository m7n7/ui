import { Checkbox } from "@mtnt/ui"
import {
  FlowBoard,
  FlowBoardProvider,
  reduceFlowBoard,
  toFlowBoardState,
  useFlowBoard,
} from "@mtnt/ui/flow-board"
import type { NodeRun } from "@mtnt/ui/flow-board"
import { useEffect, useReducer, useState } from "react"
import type { FC } from "react"

import { TOKYO_EDGES, TOKYO_NODES } from "./flow.ts"
import css from "./index.module.css"
import { runFlow } from "./run-flow.ts"
import { SettingsForm, SettingsNode } from "./settings-node.tsx"
import {
  ComputeForm,
  ComputeNode,
} from "../../../../flow-node/docs/examples/node-types/compute-node.tsx"
import {
  DataForm,
  DataNode,
} from "../../../../flow-node/docs/examples/node-types/data-node.tsx"
import {
  ChartForm,
  ChartNode,
  FieldsNode,
  TableForm,
  TableNode,
} from "../../../../flow-node/docs/examples/node-types/view-nodes.tsx"

const NODE_TYPES = {
  chart: ChartNode,
  compute: ComputeNode,
  data: DataNode,
  fields: FieldsNode,
  settings: SettingsNode,
  table: TableNode,
}

const NODE_FORMS = {
  chart: ChartForm,
  compute: ComputeForm,
  data: DataForm,
  settings: SettingsForm,
  table: TableForm,
}

/** It works anywhere inside the provider */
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

const TokyoFix: FC = () => {
  const [state, dispatch] = useReducer(
    reduceFlowBoard,
    { nodes: TOKYO_NODES, edges: TOKYO_EDGES },
    toFlowBoardState
  )
  const { nodes, edges } = state
  const [runs, setRuns] = useState<Record<string, NodeRun>>({})

  useEffect(() => {
    let isCurrent = true
    void runFlow(nodes, edges).then(next => {
      if (isCurrent) setRuns(next)
    })

    return () => {
      isCurrent = false
    }
  }, [nodes, edges])

  return (
    <FlowBoardProvider
      state={state}
      onAction={dispatch}
      nodeTypes={NODE_TYPES}
      nodeForms={NODE_FORMS}
      runs={runs}>
      <div className="flex flex-col gap-1">
        <Toolbar />
        <FlowBoard className={css["board"]} aria-label="Tokyo fix" />
      </div>
    </FlowBoardProvider>
  )
}

export { TokyoFix }
