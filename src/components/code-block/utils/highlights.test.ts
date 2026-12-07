import { deepStrictEqual } from "node:assert"
import { describe, test } from "node:test"

import { toHighlights } from "./highlights.js"

void describe("src/components/code-block/utils/highlights :: toHighlights :: valid", () => {
  void test("given [a line ending in a line comment mark] should [strip it, and list the line]", () => {
    deepStrictEqual(
      toHighlights(
        "const a = 1\nconst b = 2 // [!code highlight]\nconst c = 3"
      ),
      { code: "const a = 1\nconst b = 2\nconst c = 3", highlightedLines: [2] }
    )
  })

  void test("given [a line ending in a JSX comment mark] should [strip it, and list the line]", () => {
    deepStrictEqual(
      toHighlights("<div>\n  <Button /> {/* [!code highlight] */}\n</div>"),
      { code: "<div>\n  <Button />\n</div>", highlightedLines: [2] }
    )
  })

  void test("given [a line ending in a block comment mark] should [strip it, and list the line]", () => {
    deepStrictEqual(toHighlights("color: red; /* [!code highlight] */"), {
      code: "color: red;",
      highlightedLines: [1],
    })
  })

  void test("given [no mark] should [keep the code as written]", () => {
    deepStrictEqual(toHighlights("const a = 1\n// a comment"), {
      code: "const a = 1\n// a comment",
      highlightedLines: [],
    })
  })
})

void describe("src/components/code-block/utils/highlights :: toHighlights :: edge", () => {
  void test("given [marks on several lines] should [list each, from 1]", () => {
    deepStrictEqual(
      toHighlights("a // [!code highlight]\nb\nc // [!code highlight]")
        .highlightedLines,
      [1, 3]
    )
  })

  void test("given [the mark in the middle of a line] should [keep the line as written]", () => {
    deepStrictEqual(toHighlights("a // [!code highlight] b"), {
      code: "a // [!code highlight] b",
      highlightedLines: [],
    })
  })

  void test("given [a line that is only the mark] should [remove it, and list the line below]", () => {
    deepStrictEqual(toHighlights("a\n  // [!code highlight]\nb"), {
      code: "a\nb",
      highlightedLines: [2],
    })
  })

  void test("given [a line that is only a mark with a count] should [remove it, and list that many lines below]", () => {
    deepStrictEqual(toHighlights("a\n  // [!code highlight:2]\n  b\n  c\nd"), {
      code: "a\n  b\n  c\nd",
      highlightedLines: [2, 3],
    })
  })

  void test("given [a mark with a count at the end of a line] should [list the line and the lines below, that many in all]", () => {
    deepStrictEqual(toHighlights("a // [!code highlight:2]\nb\nc"), {
      code: "a\nb\nc",
      highlightedLines: [1, 2],
    })
  })

  void test("given [a count past the last line] should [list up to the last line]", () => {
    deepStrictEqual(toHighlights("// [!code highlight:5]\na"), {
      code: "a",
      highlightedLines: [1],
    })
  })
})
