import { deepStrictEqual, strictEqual } from "node:assert"
import { describe, test } from "node:test"

import { reduceFlowBoard, toFlowBoardState } from "./flow-board.reducer.js"
import type { FlowBoardAction, FlowBoardState } from "./flow-board.reducer.js"
import type { FlowBoardEdge, FlowBoardNode } from "./types.js"

const QUOTES: FlowBoardNode = {
  id: "quotes",
  type: "data",
  position: { x: 0, y: 0 },
  data: { table: "quotes" },
}
const GAPS: FlowBoardNode = {
  id: "gaps",
  type: "code",
  position: { x: 40, y: 0 },
  data: { limit: 5, unit: "bp" },
  variables: {
    inputs: { quotes: { schema: { type: "array" } }, old: { schema: {} } },
  },
}
const TO_QUOTES: FlowBoardEdge = {
  from: "quotes",
  output: "rows",
  to: "gaps",
  input: "quotes",
}
const TO_OLD: FlowBoardEdge = { ...TO_QUOTES, input: "old" }

const START = toFlowBoardState({
  nodes: [QUOTES, GAPS],
  edges: [TO_QUOTES, TO_OLD],
})

const run = (...actions: readonly FlowBoardAction[]): FlowBoardState => {
  let state = START
  for (const action of actions) state = reduceFlowBoard(state, action)

  return state
}

void describe("src/features/flow-board/flow-board.reducer :: reduceFlowBoard :: valid", () => {
  void test("given [edits of data and of a schema, and a removed variable] should [give them to the node on saveDraft, and remove the edges of the removed variable]", () => {
    const edited = run(
      { type: "editData", nodeId: "gaps", data: { limit: 9 } },
      {
        type: "editVariable",
        nodeId: "gaps",
        kind: "inputs",
        name: "quotes",
        variable: {
          schema: '{ "type": "array" }',
          example: "[1]",
          hasMany: true,
        },
      },
      { type: "removeVariable", nodeId: "gaps", kind: "inputs", name: "old" }
    )
    strictEqual(edited.nodes[1], GAPS)

    const saved = reduceFlowBoard(edited, { type: "saveDraft", nodeId: "gaps" })
    deepStrictEqual(saved.nodes[1], {
      ...GAPS,
      data: { limit: 9, unit: "bp" },
      variables: {
        inputs: {
          quotes: { schema: { type: "array", examples: [[1]] }, hasMany: true },
        },
      },
    })
    deepStrictEqual(saved.edges, [TO_QUOTES])
    deepStrictEqual(saved.drafts, {})
  })

  void test("given [a node with edges, edits, the selection and the open drawer] should [remove them with the node]", () => {
    const state = run(
      { type: "editData", nodeId: "gaps", data: { limit: 9 } },
      { type: "openDrawer", nodeId: "gaps" },
      { type: "removeNode", nodeId: "gaps" }
    )

    deepStrictEqual(state, toFlowBoardState({ nodes: [QUOTES], edges: [] }))
  })
})

void describe("src/features/flow-board/flow-board.reducer :: reduceFlowBoard :: edge", () => {
  void test("given [a save that removes the selected edge] should [clear the selection]", () => {
    const state = run(
      { type: "selectEdge", edge: TO_OLD },
      { type: "removeVariable", nodeId: "gaps", kind: "inputs", name: "old" },
      { type: "saveDraft", nodeId: "gaps" }
    )

    deepStrictEqual(state.edges, [TO_QUOTES])
    strictEqual(state.selection, undefined)
  })

  void test("given [a selected edge whose side changes] should [change it in the selection too]", () => {
    const { edges, selection } = run(
      { type: "selectEdge", edge: TO_OLD },
      { type: "setEdgeSide", edges: [TO_OLD], end: "from", side: "left" }
    )

    deepStrictEqual(selection, { type: "edge", edge: edges[1] })
  })

  void test("given [a new input named __proto__] should [save it as an own key of the node's variables]", () => {
    const state = run(
      {
        type: "editVariable",
        nodeId: "gaps",
        kind: "inputs",
        name: "__proto__",
        variable: { schema: "{}", example: "", hasMany: false },
      },
      { type: "saveDraft", nodeId: "gaps" }
    )

    deepStrictEqual(Object.keys(state.nodes[1]?.variables?.inputs ?? {}), [
      "quotes",
      "old",
      "__proto__",
    ])
  })
})

void describe("src/features/flow-board/flow-board.reducer :: reduceFlowBoard :: invalid", () => {
  void test("given [a draft whose schema has a mistake] should [return the same state]", () => {
    const edited = run({
      type: "editVariable",
      nodeId: "gaps",
      kind: "inputs",
      name: "quotes",
      variable: { schema: '{ "type": "arry" }', example: "", hasMany: false },
    })

    strictEqual(
      reduceFlowBoard(edited, { type: "saveDraft", nodeId: "gaps" }),
      edited
    )
  })
})
