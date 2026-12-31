import { deepStrictEqual } from "node:assert"
import { describe, test } from "node:test"

import {
  findAutoSides,
  findEdgeSides,
  findSidePicks,
  toPortSides,
} from "./edge-sides.js"
import type { BoardPort, CellArea, FlowBoardEdge } from "../types.js"

const USERS: CellArea = { x: 20, y: 0, columns: 10, rows: 5 }
const AT_THE_LEFT: CellArea = { x: 0, y: 0, columns: 10, rows: 5 }
const AT_THE_RIGHT: CellArea = { x: 40, y: 0, columns: 10, rows: 5 }
const UNDER: CellArea = { x: 25, y: 10, columns: 10, rows: 5 }

const toSession = (to: string): FlowBoardEdge => ({
  from: "users",
  output: "id",
  to,
  input: "user_id",
})
const EDGES = [toSession("left"), toSession("right")]
const AREAS = { users: USERS, left: AT_THE_LEFT, right: AT_THE_RIGHT }

const toPort = (hasLabel: boolean): BoardPort => ({
  nodeId: "users",
  kind: "outputs",
  name: "id",
  portSide: "right",
  hasLabel,
  schema: {},
  hasMany: false,
  row: 2,
})
const toPorts = (hasLabel: boolean): Record<string, BoardPort> => ({
  "users/outputs/id": toPort(hasLabel),
})

void describe("src/features/flow-board/utils/edge-sides :: findAutoSides :: valid", () => {
  void test("given [a node to the right] should [leave right and enter left]", () => {
    deepStrictEqual(findAutoSides(USERS, AT_THE_RIGHT), {
      from: "right",
      to: "left",
    })
  })

  void test("given [a node to the left] should [leave left and enter right]", () => {
    deepStrictEqual(findAutoSides(USERS, AT_THE_LEFT), {
      from: "left",
      to: "right",
    })
  })
})

void describe("src/features/flow-board/utils/edge-sides :: findAutoSides :: edge", () => {
  void test("given [nodes that share a column, or a node and itself] should [join them on the left]", () => {
    deepStrictEqual(findAutoSides(USERS, UNDER), { from: "left", to: "left" })
    deepStrictEqual(findAutoSides(USERS, USERS), { from: "left", to: "left" })
  })

  void test("given [a node that starts in the column after the other ends] should [leave right and enter left]", () => {
    deepStrictEqual(findAutoSides(USERS, { ...AT_THE_RIGHT, x: 30 }), {
      from: "right",
      to: "left",
    })
  })
})

void describe("src/features/flow-board/utils/edge-sides :: findEdgeSides :: valid", () => {
  void test("given [a side the user picked] should [keep it over the automatic one]", () => {
    deepStrictEqual(
      findEdgeSides([{ ...toSession("right"), fromSide: "left" }], {
        ports: toPorts(false),
        areas: AREAS,
        hasAutoSides: true,
      }),
      [{ from: "left", to: "left" }]
    )
  })

  void test("given [no automatic sides] should [take the side of each port]", () => {
    deepStrictEqual(
      findEdgeSides([toSession("left")], {
        ports: {
          "users/outputs/id": { ...toPort(false), portSide: "left" },
          "left/inputs/user_id": {
            ...toPort(true),
            nodeId: "left",
            kind: "inputs",
            name: "user_id",
            portSide: "right",
          },
        },
        areas: AREAS,
        hasAutoSides: false,
      }),
      [{ from: "left", to: "right" }]
    )
  })

  void test("given [an output that feeds nodes on both sides] should [leave towards each one]", () => {
    deepStrictEqual(
      findEdgeSides(EDGES, {
        ports: toPorts(false),
        areas: AREAS,
        hasAutoSides: true,
      }),
      [
        { from: "left", to: "right" },
        { from: "right", to: "left" },
      ]
    )
  })
})

void describe("src/features/flow-board/utils/edge-sides :: findEdgeSides :: edge", () => {
  void test("given [a port with its name and edges that do not agree] should [keep its one side]", () => {
    deepStrictEqual(
      findEdgeSides(EDGES, {
        ports: toPorts(true),
        areas: AREAS,
        hasAutoSides: true,
      }),
      [
        { from: "right", to: "right" },
        { from: "right", to: "left" },
      ]
    )
  })
})

void describe("src/features/flow-board/utils/edge-sides :: toPortSides :: valid", () => {
  void test("given [edges on both sides of a port, the right one first] should [list the left side first]", () => {
    deepStrictEqual(
      toPortSides(EDGES, [
        { from: "right", to: "left" },
        { from: "left", to: "right" },
      ])["users/outputs/id"],
      ["left", "right"]
    )
  })
})

void describe("src/features/flow-board/utils/edge-sides :: findSidePicks :: valid", () => {
  const board = {
    ports: toPorts(false),
    areas: AREAS,
    hasAutoSides: true,
    selectedEdge: undefined,
  }

  void test("given [a port on the right] should [move only its edges there to the left]", () => {
    deepStrictEqual(findSidePicks(toPort(false), { ...board, edges: EDGES }), [
      { edges: [toSession("right")], end: "from", side: "left" },
    ])
  })

  void test("given [an edge the user moved] should [let the board pick its side again]", () => {
    const edge: FlowBoardEdge = { ...toSession("left"), fromSide: "right" }

    deepStrictEqual(findSidePicks(toPort(false), { ...board, edges: [edge] }), [
      { edges: [edge], end: "from", side: undefined },
    ])
  })

  void test("given [a selected edge at the port] should [move it alone]", () => {
    const areas = { ...AREAS, left: AT_THE_RIGHT }

    deepStrictEqual(
      findSidePicks(toPort(false), {
        ...board,
        areas,
        edges: EDGES,
        selectedEdge: toSession("left"),
      }),
      [{ edges: [toSession("left")], end: "from", side: "left" }]
    )
  })
})
