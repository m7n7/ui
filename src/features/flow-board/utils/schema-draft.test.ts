import { deepStrictEqual, ok } from "node:assert"
import { describe, test } from "node:test"

import { reviewSchemaDraft } from "./schema-draft.js"

void describe("src/features/flow-board/utils/schema-draft :: reviewSchemaDraft :: valid", () => {
  void test("given [a schema and an example that fits] should [return the schema with the example first in its examples]", () => {
    deepStrictEqual(
      reviewSchemaDraft({
        schema: '{ "type": "number", "examples": [160] }',
        example: "155.2",
      }),
      { schema: { type: "number", examples: [155.2, 160] } }
    )
  })
})

void describe("src/features/flow-board/utils/schema-draft :: reviewSchemaDraft :: edge", () => {
  void test("given [a pattern the example does not match] should [pass, because a pattern can take the browser hours to run]", () => {
    deepStrictEqual(
      reviewSchemaDraft({
        schema: '{ "type": "string", "pattern": "^(a+)+$" }',
        example: '"aaaaaaaa!"',
      }),
      {
        schema: {
          type: "string",
          pattern: "^(a+)+$",
          examples: ["aaaaaaaa!"],
        },
      }
    )
  })

  void test("given [two patterns of property names] should [pass an example that fits one of them]", () => {
    const schema = {
      type: "object",
      patternProperties: {
        "^n_": { type: "number" },
        "^s_": { type: "string" },
      },
      additionalProperties: false,
    }

    deepStrictEqual(
      reviewSchemaDraft({
        schema: JSON.stringify(schema),
        example: '{ "n_bid": 1, "s_note": "x" }',
      }),
      { schema: { ...schema, examples: [{ n_bid: 1, s_note: "x" }] } }
    )
  })
})

void describe("src/features/flow-board/utils/schema-draft :: reviewSchemaDraft :: invalid", () => {
  void test("given [a pattern that is not a regular expression] should [return a schema problem]", () => {
    const review = reviewSchemaDraft({
      schema: '{ "pattern": "(" }',
      example: "",
    })

    ok("schemaProblem" in review)
  })

  void test("given [a schema that refers to itself without an end] should [return an example problem]", () => {
    const review = reviewSchemaDraft({
      schema: '{ "$ref": "#" }',
      example: "1",
    })

    ok("exampleProblem" in review)
  })

  void test("given [a text over 64 KB] should [refuse it without a check]", () => {
    const text = JSON.stringify("a".repeat(70_000))

    deepStrictEqual(reviewSchemaDraft({ schema: "{}", example: text }), {
      exampleProblem: "Type at most 64 KB",
    })
    deepStrictEqual(
      reviewSchemaDraft({ schema: `{ "title": ${text} }`, example: "" }),
      { schemaProblem: "Type at most 64 KB" }
    )
  })

  void test("given [a keyword JSON Schema does not know] should [return a schema problem]", () => {
    deepStrictEqual(
      reviewSchemaDraft({ schema: '{ "requierd": ["bid"] }', example: "" }),
      { schemaProblem: 'unknown keyword: "requierd"' }
    )
  })

  void test("given [an example that does not fit] should [say where and why]", () => {
    deepStrictEqual(
      reviewSchemaDraft({
        schema:
          '{ "type": "array", "items": { "type": "object", "properties": { "bid": { "type": "number" } } } }',
        example: '[{ "bid": "155" }]',
      }),
      { exampleProblem: "[0].bid: must be number" }
    )
  })
})
