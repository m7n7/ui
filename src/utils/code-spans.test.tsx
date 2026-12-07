import { deepStrictEqual } from "node:assert"
import { describe, test } from "node:test"
import { isValidElement } from "react"
import type { ReactNode } from "react"

import { toCodeSpans } from "./code-spans.js"

// Each node as text, a code span between angle brackets, eg. `<size>`
const toShape = (nodes: ReactNode[]) =>
  nodes.map(node =>
    isValidElement<{ children: string }>(node)
      ? `<${node.props.children}>`
      : node
  )

void describe("src/utils/code-spans :: toCodeSpans :: valid", () => {
  void test("given [a text with two spans] should [turn each into code]", () => {
    deepStrictEqual(toShape(toCodeSpans("Pass `size` or `tone`.")), [
      "Pass ",
      "<size>",
      " or ",
      "<tone>",
      ".",
    ])
  })
})

void describe("src/utils/code-spans :: toCodeSpans :: edge", () => {
  void test("given [no backtick] should [return the text]", () => {
    deepStrictEqual(toShape(toCodeSpans("Plain text")), ["Plain text"])
  })

  void test("given [a span at both ends] should [not add an empty text]", () => {
    deepStrictEqual(toShape(toCodeSpans("`a` and `b`")), [
      "<a>",
      " and ",
      "<b>",
    ])
  })

  void test("given [a backtick with no partner] should [keep it as text]", () => {
    deepStrictEqual(toShape(toCodeSpans("Pass `size` or `tone")), [
      "Pass ",
      "<size>",
      " or `tone",
    ])
  })

  void test("given [a lone backtick] should [keep it as text]", () => {
    deepStrictEqual(toShape(toCodeSpans("`")), ["`"])
  })
})
