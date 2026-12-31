import { strictEqual } from "node:assert"
import { describe, test } from "node:test"

import { formatSchemaType } from "./format-schema-type.js"

void describe("src/features/flow-board/utils/format-schema-type :: formatSchemaType :: valid", () => {
  void test("given [a list of objects with an optional field] should [format it as a TypeScript type]", () => {
    strictEqual(
      formatSchemaType({
        type: "array",
        items: {
          type: "object",
          properties: { bid: { type: "number" }, note: { type: "string" } },
          required: ["bid"],
        },
      }),
      "{ bid: number; note?: string }[]"
    )
  })
})

void describe("src/features/flow-board/utils/format-schema-type :: formatSchemaType :: edge", () => {
  void test("given [a type list with integer and number] should [name number once]", () => {
    strictEqual(formatSchemaType({ type: ["integer", "number"] }), "number")
  })
})
