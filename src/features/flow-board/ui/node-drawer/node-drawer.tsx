import { read } from "@asd14/m/object"
import { useContext, useId } from "react"
import type { FC, KeyboardEvent, ReactNode } from "react"

import css from "./node-drawer.module.css"
import { Button } from "../../../../components/button/button.js"
import { Drawer } from "../../../../components/drawer/drawer.js"
import { Form } from "../../../../components/form/form.js"
import { XIcon } from "../../../../components/icon/index.js"
import { Tabs } from "../../../../components/tabs/tabs.js"
import type { TabsItem } from "../../../../components/tabs/tabs.js"
import { BoardPartsContext, getContextValue } from "../../context.js"
import type { FlowBoardTab } from "../../flow-board.reducer.js"
import { useFlowBoard } from "../../hooks/flow-board.js"
import type { FlowBoardNode, NodeInputs, VariableKind } from "../../types.js"
import { formatEdge } from "../../utils/connection.js"
import type { Ports } from "../../utils/connection.js"
import {
  isDraftCorrect,
  areVariablesCorrect,
  listBrokenEdges,
  listRemovedEdges,
  toDraftVariables,
} from "../../utils/node-draft.js"
import { formatPortKey, formatKindKey } from "../../utils/port-key.js"
import { VariableList } from "../variable-list/variable-list.js"

type NodeDrawerProps = {
  node: FlowBoardNode
  /** What the last runs gave the inputs of the node */
  inputs: NodeInputs
  /** The ports of the board, by the key of `formatPortKey` */
  ports: Ports
  /** The inputs and the outputs the user can add and remove, by `formatKindKey` */
  variableKinds: Readonly<Record<string, boolean>>
  /** The element the drawer slides over: the board */
  container: HTMLElement | null
  /** The width of the drawer */
  columns: number
}

const KIND_LABELS = { inputs: "Inputs", outputs: "Outputs" } as const

/** The name of a tab, with a `*` for an edit, and an icon for a mistake */
const toTabLabel = (
  name: ReactNode,
  { isEdited, isCorrect }: { isEdited: boolean; isCorrect: boolean }
): ReactNode => (
  <span className={css["tab"]}>
    <span>{name}</span>
    {isEdited ? <span aria-label="not saved">*</span> : undefined}
    {isCorrect ? undefined : <XIcon aria-label="Has a mistake" />}
  </span>
)

/**
 * The drawer over a board, with one node: its own fields, its inputs and its
 * outputs, in a tab each. One Save sends the edits of all three, once every schema
 * is correct. Enter in a line of text saves too, or Ctrl+Enter in a text of
 * several lines.
 */
const NodeDrawer: FC<NodeDrawerProps> = ({
  node,
  inputs,
  ports,
  variableKinds,
  container,
  columns,
}) => {
  const formId = useId()
  const { state, dispatch } = useFlowBoard()
  const { nodeForms, runs } = getContextValue(useContext(BoardPartsContext), {
    name: "NodeDrawer",
    parent: "FlowBoardProvider",
  })
  const { edges, drawer, drafts } = state
  const { id: nodeId } = node
  const NodeForm = read(node.type, nodeForms)
  const draft = read(nodeId, drafts) ?? {}
  const isEdited = Object.keys(draft).length !== 0
  const canSave = isEdited && isDraftCorrect(draft)

  const lastValues = {
    // A schema describes what one node gives, so the first one is enough
    inputs: Object.fromEntries(
      Object.entries(inputs).map(([name, valueByNode]) => [
        name,
        Object.values(valueByNode)[0],
      ])
    ),
    outputs: read(nodeId, runs)?.outputs ?? {},
  }

  const toKindTab = (kind: VariableKind): TabsItem<FlowBoardTab> => {
    const variableDrafts = draft[kind]
    const variables = toDraftVariables(variableDrafts, { nodeId, kind, ports })
    const count = Object.keys(variables).length
    const canAdd = read(formatKindKey(nodeId, kind), variableKinds) ?? false

    return {
      value: kind,
      disabled: count === 0 && !canAdd,
      label: toTabLabel(`${KIND_LABELS[kind]} ${count}`, {
        isEdited: variableDrafts !== undefined,
        isCorrect: areVariablesCorrect(variableDrafts),
      }),
      content: (
        <VariableList
          key={nodeId}
          kind={kind}
          variables={variables}
          canAdd={canAdd}
          openName={drawer.variableName}
          onOpen={variableName => {
            dispatch({
              type: "openDrawer",
              nodeId,
              tab: kind,
              ...(variableName === undefined ? {} : { variableName }),
            })
          }}
          onChange={(name, variable) => {
            dispatch({ type: "editVariable", nodeId, kind, name, variable })
          }}
          onRemove={name => {
            dispatch({ type: "removeVariable", nodeId, kind, name })
          }}
          findBrokenEdges={(name, variable) => {
            const port = read(formatPortKey({ nodeId, kind, name }), ports)
            return port === undefined
              ? []
              : listBrokenEdges(variable, { port, ports, edges })
          }}
          removedEdges={listRemovedEdges(
            variableDrafts === undefined ? {} : { [kind]: variableDrafts },
            { nodeId, edges }
          ).map(formatEdge)}
          lastValues={lastValues[kind]}
        />
      ),
    }
  }

  const tabs: TabsItem<FlowBoardTab>[] = [
    {
      value: "details",
      disabled: NodeForm === undefined,
      label: toTabLabel("Details", {
        isEdited: draft.data !== undefined,
        isCorrect: true,
      }),
      content:
        NodeForm === undefined ? undefined : (
          // The key gives each node fresh fields. `nodeForms` pairs a type with
          // its form, and TypeScript cannot follow the pair
          <NodeForm
            key={nodeId}
            id={nodeId}
            data={{ ...node.data, ...draft.data } as never}
            onChange={data => {
              dispatch({ type: "editData", nodeId, data })
            }}
          />
        ),
    },
    toKindTab("inputs"),
    toKindTab("outputs"),
  ]
  // A node without the tab of the node before it shows its own first one
  const tab =
    tabs.find(({ value, disabled }) => value === drawer.tab && !disabled) ??
    tabs.find(({ disabled }) => !disabled)

  const handleKeyDown = (event: KeyboardEvent<HTMLFormElement>) => {
    if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
      event.preventDefault()
      event.currentTarget.requestSubmit()
    }
  }

  return (
    <Drawer
      className={css["drawer"]}
      title={`${node.type}: ${nodeId}`}
      container={container}
      columns={columns}
      isModal={false}
      isOpen={drawer.isOpen && tab !== undefined}
      onChange={() => {
        dispatch({ type: "closeDrawer" })
      }}
      footer={
        <>
          <Button
            variant="ghost"
            disabled={!isEdited}
            onClick={() => {
              dispatch({ type: "discardDraft", nodeId })
            }}>
            Discard
          </Button>
          <Button type="submit" form={formId} disabled={!canSave}>
            Save
          </Button>
        </>
      }>
      <Form
        id={formId}
        onFormSubmit={() => {
          dispatch({ type: "saveDraft", nodeId })
        }}
        onKeyDown={handleKeyDown}>
        <Tabs
          aria-label={`Parts of ${nodeId}`}
          isInBox={true}
          tabs={tabs.map(item => ({
            ...item,
            content: <div className={css["fields"]}>{item.content}</div>,
          }))}
          value={tab?.value ?? "details"}
          onChange={value => {
            dispatch({ type: "openDrawer", nodeId, tab: value })
          }}
        />
      </Form>
    </Drawer>
  )
}

NodeDrawer.displayName = "MTNTFlowNodeDrawer"

export { NodeDrawer }
