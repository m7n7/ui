import { deepStrictEqual, strictEqual } from "node:assert"
import { describe, test } from "node:test"

import { createElement } from "react"

import { splitFirstLine, toSlug, toText } from "./text.ts"

void describe("docs/site/src/ui/mdx-components/utils/text :: toText :: valid", () => {
  void test("given [a string] should [return it]", () => {
    strictEqual(toText("Lists"), "Lists")
  })

  void test("given [text and elements] should [return the text of each, joined]", () => {
    strictEqual(
      toText(["The ", createElement("code", undefined, "gap"), " utility"]),
      "The gap utility"
    )
  })
})

void describe("docs/site/src/ui/mdx-components/utils/text :: toText :: edge", () => {
  void test("given [no node] should [return an empty string]", () => {
    strictEqual(toText(undefined), "")
  })
})

void describe("docs/site/src/ui/mdx-components/utils/text :: toSlug :: valid", () => {
  void test("given [words] should [lowercase them, a hyphen for each space]", () => {
    strictEqual(toSlug("ASCII drawings"), "ascii-drawings")
  })

  void test("given [punctuation] should [remove it]", () => {
    strictEqual(toSlug("Space, in rows!"), "space-in-rows")
  })
})

void describe("docs/site/src/ui/mdx-components/utils/text :: toSlug :: edge", () => {
  void test("given [a hyphen and an underscore] should [keep them]", () => {
    strictEqual(toSlug("tri-state_switch"), "tri-state_switch")
  })
})

void describe("docs/site/src/ui/mdx-components/utils/text :: splitFirstLine :: valid", () => {
  void test("given [two lines in one string] should [split it at the newline]", () => {
    deepStrictEqual(splitFirstLine(["WCAG 2.2\n4.5:1 for text"]), [
      ["WCAG 2.2"],
      ["4.5:1 for text"],
    ])
  })

  void test("given [an element on the first line] should [keep it in the first line]", () => {
    const code = createElement("code", { key: "gap" }, "gap")

    deepStrictEqual(splitFirstLine(["The ", code, " utility\nIts rows"]), [
      ["The ", code, " utility"],
      ["Its rows"],
    ])
  })
})

void describe("docs/site/src/ui/mdx-components/utils/text :: splitFirstLine :: edge", () => {
  void test("given [no newline] should [return every node as the first line]", () => {
    deepStrictEqual(splitFirstLine(["WCAG 2.2"]), [["WCAG 2.2"], []])
  })
})
