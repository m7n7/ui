import { deepStrictEqual } from "node:assert"
import { describe, test } from "node:test"

import { walkEdges } from "./walk.js"

void describe("src/features/flow-board/utils/walk :: walkEdges :: edge", () => {
  void test("given [edges that close a cycle] should [collect each node once and return]", () => {
    deepStrictEqual(
      walkEdges(
        [
          { from: "a", output: "out", to: "b", input: "in" },
          { from: "b", output: "out", to: "a", input: "in" },
        ],
        { from: "a", direction: "after" }
      ),
      new Set(["a", "b"])
    )
  })
})
