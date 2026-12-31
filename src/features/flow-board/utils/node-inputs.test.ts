import { deepStrictEqual } from "node:assert"
import { describe, test } from "node:test"

import { toInputsByNode } from "./node-inputs.js"
import type { FlowBoardEdge } from "../types.js"

const toEdge = (from: string, to: string, input: string): FlowBoardEdge => ({
  from,
  output: "rows",
  to,
  input,
})

void describe("src/features/flow-board/utils/node-inputs :: toInputsByNode :: valid", () => {
  void test("given [two nodes that feed one input, and a node without an output] should [collect the two values by node, and leave the other input out]", () => {
    deepStrictEqual(
      toInputsByNode(
        [
          toEdge("quotes", "gaps", "prices"),
          toEdge("news", "gaps", "prices"),
          toEdge("idle", "gaps", "other"),
        ],
        {
          quotes: { status: "done", outputs: { rows: [1] } },
          news: { status: "done", outputs: { rows: [2] } },
          idle: { status: "waiting" },
        }
      ),
      { gaps: { prices: { quotes: [1], news: [2] } } }
    )
  })
})

void describe("src/features/flow-board/utils/node-inputs :: toInputsByNode :: edge", () => {
  void test("given [nodes with the names of Object's own keys] should [collect their inputs as those of any node]", () => {
    const runs = { quotes: { status: "done", outputs: { rows: [1] } } } as const

    deepStrictEqual(
      Object.entries(
        toInputsByNode(
          [
            toEdge("quotes", "__proto__", "prices"),
            toEdge("quotes", "constructor", "name"),
          ],
          runs
        )
      ),
      [
        ["__proto__", { prices: { quotes: [1] } }],
        ["constructor", { name: { quotes: [1] } }],
      ]
    )
  })
})
