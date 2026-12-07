import { deepStrictEqual, strictEqual } from "node:assert"
import { describe, test } from "node:test"
import { render } from "@testing-library/react"

import { Diff } from "./diff.js"

void describe("src/components/diff/diff :: Diff :: valid", () => {
  void test("given [a replaced word] should [render it in a del and its replacement in an ins]", () => {
    const { container } = render(<Diff before="a red box" after="a blue box" />)

    deepStrictEqual(
      [...container.querySelectorAll("del")].map(
        element => element.textContent
      ),
      ["red"]
    )
    deepStrictEqual(
      [...container.querySelectorAll("ins")].map(
        element => element.textContent
      ),
      ["blue"]
    )
    strictEqual(container.textContent, "a redblue box")
  })
})

void describe("src/components/diff/diff :: Diff :: edge", () => {
  void test("given [two equal texts] should [render no del and no ins]", () => {
    const { container } = render(<Diff before="same" after="same" />)

    strictEqual(container.querySelectorAll("del, ins").length, 0)
    strictEqual(container.textContent, "same")
  })
})
