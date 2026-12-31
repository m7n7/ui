import { strictEqual } from "node:assert"
import { describe, test } from "node:test"

import { findEdgeMismatch, findRefusal } from "./connection.js"
import { formatPortKey } from "./port-key.js"
import type { BoardPort, FlowBoardEdge } from "../types.js"

const toPort = (
  nodeId: string,
  kind: "inputs" | "outputs",
  { hasMany = false }: { hasMany?: boolean } = {}
): BoardPort => ({
  nodeId,
  kind,
  name: kind === "inputs" ? "rows" : "out",
  portSide: kind === "inputs" ? "left" : "right",
  schema: {},
  hasMany,
  hasLabel: true,
  row: 1,
})
const toEdge = (from: string, to: string): FlowBoardEdge => ({
  from,
  output: "out",
  to,
  input: "rows",
})

void describe("src/features/flow-board/utils/connection :: findRefusal :: valid", () => {
  void test("given [an input that takes several nodes] should [take a second node]", () => {
    strictEqual(
      findRefusal(
        toPort("b", "outputs"),
        toPort("c", "inputs", { hasMany: true }),
        [toEdge("a", "c")]
      ),
      undefined
    )
  })
})

void describe("src/features/flow-board/utils/connection :: findRefusal :: invalid", () => {
  void test("given [an edge back to a node before it, or to its own node] should [say it closes a cycle]", () => {
    strictEqual(
      findRefusal(toPort("b", "outputs"), toPort("a", "inputs"), [
        toEdge("a", "b"),
      ]),
      "This edge closes a cycle"
    )
    strictEqual(
      findRefusal(toPort("a", "outputs"), toPort("a", "inputs"), []),
      "This edge closes a cycle"
    )
  })

  void test("given [a second edge into an input] should [refuse it, also from a node that already feeds it]", () => {
    const edges = [toEdge("a", "c")]

    strictEqual(
      findRefusal(toPort("b", "outputs"), toPort("c", "inputs"), edges),
      "rows already has an edge"
    )
    strictEqual(
      findRefusal(
        { ...toPort("a", "outputs"), name: "other" },
        toPort("c", "inputs", { hasMany: true }),
        edges
      ),
      "a already feeds rows"
    )
  })
})

void describe("src/features/flow-board/utils/connection :: findEdgeMismatch :: valid", () => {
  void test("given [two edges into an input that takes one node] should [break the second and keep the first]", () => {
    const edges = [toEdge("a", "c"), toEdge("b", "c")] as const
    const ports = Object.fromEntries(
      [
        toPort("a", "outputs"),
        toPort("b", "outputs"),
        toPort("c", "inputs"),
      ].map(port => [formatPortKey(port), port])
    )

    strictEqual(findEdgeMismatch(edges[0], { ports, edges }), undefined)
    strictEqual(
      findEdgeMismatch(edges[1], { ports, edges }),
      "rows already has an edge"
    )
  })
})
