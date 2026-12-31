import { notStrictEqual, strictEqual } from "node:assert"
import { describe, test } from "node:test"

import { formatPortKey } from "./port-key.js"

void describe("src/features/flow-board/utils/port-key :: formatPortKey :: valid", () => {
  void test("given [a node, a kind and a name] should [join them]", () => {
    strictEqual(
      formatPortKey({ nodeId: "quotes", kind: "outputs", name: "rows" }),
      "quotes/outputs/rows"
    )
  })
})

void describe("src/features/flow-board/utils/port-key :: formatPortKey :: edge", () => {
  void test("given [an id and a name with a slash] should [give each port its own key]", () => {
    notStrictEqual(
      formatPortKey({ nodeId: "a", kind: "outputs", name: "b/outputs/c" }),
      formatPortKey({ nodeId: "a/outputs/b", kind: "outputs", name: "c" })
    )
  })
})
