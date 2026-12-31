import { deepStrictEqual } from "node:assert"
import { describe, test } from "node:test"

import { findStepRoute } from "./step-path.js"

void describe("src/features/flow-board/utils/step-path :: findStepRoute :: valid", () => {
  void test("given [an input to the right, in lane 0 and in lane 1] should [take one step before the input, a column further in lane 1]", () => {
    const from = { x: 0, y: 0, side: "right" } as const
    const to = { x: 10, y: 2, side: "left" } as const

    deepStrictEqual(findStepRoute(from, to), [
      { x: 0, y: 0 },
      { x: 8, y: 0 },
      { x: 8, y: 2 },
      { x: 10, y: 2 },
    ])
    deepStrictEqual(findStepRoute(from, to, { lane: 1 }), [
      { x: 0, y: 0 },
      { x: 7, y: 0 },
      { x: 7, y: 2 },
      { x: 10, y: 2 },
    ])
  })

  void test("given [an input to the left of its output, in lane 1] should [take its last step a column further from the node]", () => {
    deepStrictEqual(
      findStepRoute(
        { x: 20, y: 5, side: "right" },
        { x: 0, y: 1, side: "left" },
        { lane: 1 }
      ),
      [
        { x: 20, y: 5 },
        { x: 22, y: 5 },
        { x: 22, y: 3 },
        { x: -3, y: 3 },
        { x: -3, y: 1 },
        { x: 0, y: 1 },
      ]
    )
  })
})

void describe("src/features/flow-board/utils/step-path :: findStepRoute :: edge", () => {
  void test("given [an input on the same row, less than 4 columns to the right] should [go straight to it]", () => {
    deepStrictEqual(
      findStepRoute(
        { x: 10, y: 3, side: "right" },
        { x: 12, y: 3, side: "left" }
      ),
      [
        { x: 10, y: 3 },
        { x: 12, y: 3 },
      ]
    )
  })
})
