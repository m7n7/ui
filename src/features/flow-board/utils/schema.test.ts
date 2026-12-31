import { strictEqual } from "node:assert"
import { describe, test } from "node:test"

import { findSchemaMismatch } from "./schema.js"
import type { JSONSchema } from "./schema.js"

const toRows = (type: "number" | "string"): JSONSchema => ({
  type: "array",
  items: { type: "object", properties: { bid: { type } } },
})

void describe("src/features/flow-board/utils/schema :: findSchemaMismatch :: valid", () => {
  void test("given [an integer output and a number input] should [fit one way only]", () => {
    strictEqual(
      findSchemaMismatch({ type: "integer" }, { type: "number" }),
      undefined
    )
    strictEqual(
      findSchemaMismatch({ type: "number" }, { type: "integer" }),
      "number, expected integer"
    )
  })

  void test("given [an output that can be null] should [refuse an input that cannot]", () => {
    strictEqual(
      findSchemaMismatch({ type: ["string", "null"] }, { type: "string" }),
      "null, expected string"
    )
  })

  void test("given [a nested property of another type] should [return the first mismatch with its path]", () => {
    strictEqual(
      findSchemaMismatch(toRows("string"), toRows("number")),
      "[].bid: string, expected number"
    )
  })

  void test("given [a property the input requires] should [refuse an output that leaves it out or optional]", () => {
    const input: JSONSchema = { type: "object", required: ["bid"] }

    strictEqual(
      findSchemaMismatch(
        { type: "object", properties: { ask: { type: "number" } } },
        input
      ),
      "bid: missing"
    )
    strictEqual(
      findSchemaMismatch(
        { type: "object", properties: { bid: { type: "number" } } },
        input
      ),
      "bid: optional, expected required"
    )
  })
})

void describe("src/features/flow-board/utils/schema :: findSchemaMismatch :: edge", () => {
  void test("given [the same enum of lists on both sides] should [return undefined]", () => {
    strictEqual(
      findSchemaMismatch({ enum: [[1, 2]] }, { enum: [[1, 2]] }),
      undefined
    )
  })

  void test("given [a required property with the name of an Object method] should [return that it is missing]", () => {
    strictEqual(
      findSchemaMismatch(
        { type: "object", properties: {} },
        { type: "object", required: ["toString"] }
      ),
      "toString: missing"
    )
  })
})
