import { deepStrictEqual, strictEqual } from "node:assert"
import { describe, test } from "node:test"

import {
  findCommentDescription,
  findCommentExamples,
  findCommentSees,
  findCommentSummary,
  findCommentThrows,
} from "./jsdoc-parse.ts"
import { findCommentLines } from "./ts-parse.ts"

const SOURCE = [
  'type ButtonSize = "sm" | "lg"',
  "",
  "/**",
  " * Props for the Button component.",
  " */",
  "type ButtonProps = {",
  "  size?: ButtonSize",
  "}",
  "",
  "/**",
  " * Button with two sizes. Pass `size` to pick",
  " * one.",
  " *",
  " * @example",
  ' * <Button size="sm" />',
  " */",
  "const Button: FC<ButtonProps> = () => null",
].join("\n")

void describe("docs/site/src/utils/jsdoc-parse :: findCommentSummary :: valid", () => {
  void test("given [a comment above the const] should [return its text up to the first blank line, on one line]", () => {
    strictEqual(
      findCommentSummary(findCommentLines(SOURCE, "Button")),
      "Button with two sizes. Pass `size` to pick one."
    )
  })
})

void describe("docs/site/src/utils/jsdoc-parse :: findCommentSummary :: edge", () => {
  void test("given [a .ts source with a generic arrow, which JSX cannot read] should [return its summary]", () => {
    strictEqual(
      findCommentSummary(
        findCommentLines(
          "/** Merge refs. */\nconst useMergedRef = <T>(ref: T): T => ref",
          "useMergedRef"
        )
      ),
      "Merge refs."
    )
  })

  void test("given [a const with no comment] should [return an empty string]", () => {
    strictEqual(
      findCommentSummary(
        findCommentLines("const Button = () => null", "Button")
      ),
      ""
    )
  })
})

void describe("docs/site/src/utils/jsdoc-parse :: findCommentDescription :: valid", () => {
  void test("given [a paragraph and a list after the summary] should [give each block, its wrapped lines on one line, up to the first tag]", () => {
    const source = [
      "/**",
      " * Hold a value. It works",
      " * like `useState`.",
      " *",
      " * A change calls `onChange`",
      " * either way.",
      " *",
      " * - With `isControlled: false`, the component holds",
      " *   the value",
      " * - `setValue` keeps its identity",
      " *",
      " * @example",
      " * useThing()",
      " */",
      "const useThing = () => {}",
    ].join("\n")

    deepStrictEqual(
      findCommentDescription(findCommentLines(source, "useThing")),
      [
        { type: "paragraph", text: "A change calls `onChange` either way." },
        {
          type: "list",
          items: [
            "With `isControlled: false`, the component holds the value",
            "`setValue` keeps its identity",
          ],
        },
      ]
    )
  })
})

void describe("docs/site/src/utils/jsdoc-parse :: findCommentDescription :: edge", () => {
  void test("given [a summary, then tags] should [give none]", () => {
    deepStrictEqual(
      findCommentDescription(findCommentLines(SOURCE, "Button")),
      []
    )
  })

  void test("given [a summary that a tag ends, with no blank line] should [give none]", () => {
    deepStrictEqual(
      findCommentDescription(
        findCommentLines(
          "/**\n * A hook.\n * @see {@link b} to b\n */\nconst a = 1",
          "a"
        )
      ),
      []
    )
  })
})

void describe("docs/site/src/utils/jsdoc-parse :: findCommentExamples :: valid", () => {
  void test("given [an @example at the end] should [give its code]", () => {
    deepStrictEqual(findCommentExamples(findCommentLines(SOURCE, "Button")), [
      '<Button size="sm" />',
    ])
  })

  void test("given [two @example tags, then another tag] should [give each code, up to the next tag, with its indent]", () => {
    const source = [
      "/**",
      " * A hook.",
      " *",
      " * @example",
      " * const [, ref] = useThing({",
      " *   notch: 50,",
      " * })",
      " *",
      " * @example",
      " * useThing()",
      " * @see {@link useOther} to do another thing",
      " */",
      "export const useThing = () => {}",
    ].join("\n")

    deepStrictEqual(findCommentExamples(findCommentLines(source, "useThing")), [
      "const [, ref] = useThing({\n  notch: 50,\n})",
      "useThing()",
    ])
  })
})

void describe("docs/site/src/utils/jsdoc-parse :: findCommentExamples :: edge", () => {
  void test("given [a JSDoc with no @example] should [give none]", () => {
    deepStrictEqual(
      findCommentExamples(findCommentLines(SOURCE, "ButtonProps")),
      []
    )
  })
})

const TAGS_SOURCE = [
  "/**",
  " * A hook.",
  " *",
  " * @throws {Error} Outside a `Provider`, or when a key is bound twice in",
  " *   the layer",
  " * @throws {TypeError} When the name is empty.",
  " *",
  " * @see {@link useOther} to track the wheel, and keep the page from",
  " *   scrolling.",
  " * @see Other",
  " */",
  "const useThing = () => {}",
].join("\n")

void describe("docs/site/src/utils/jsdoc-parse :: findCommentSees :: valid", () => {
  void test("given [@see tags, one wrapped] should [give each name and reason, on one line, without the end period]", () => {
    deepStrictEqual(
      findCommentSees(findCommentLines(TAGS_SOURCE, "useThing")),
      [
        {
          name: "useOther",
          reason: "to track the wheel, and keep the page from scrolling",
        },
      ]
    )
  })
})

void describe("docs/site/src/utils/jsdoc-parse :: findCommentThrows :: valid", () => {
  void test("given [@throws tags, one wrapped] should [give each type and reason, on one line, without the end period]", () => {
    deepStrictEqual(
      findCommentThrows(findCommentLines(TAGS_SOURCE, "useThing")),
      [
        {
          type: "Error",
          reason:
            "Outside a `Provider`, or when a key is bound twice in the layer",
        },
        { type: "TypeError", reason: "When the name is empty" },
      ]
    )
  })
})

void describe("docs/site/src/utils/jsdoc-parse :: findCommentThrows :: edge", () => {
  void test("given [a JSDoc with no @throws] should [give none]", () => {
    deepStrictEqual(findCommentThrows(findCommentLines(SOURCE, "Button")), [])
  })
})
