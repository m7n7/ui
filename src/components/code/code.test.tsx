import { strictEqual } from "node:assert"
import { describe, test } from "node:test"
import { render } from "@testing-library/react"

import { Code } from "./code.js"

void describe("src/components/code/code :: Code :: valid", () => {
  void test("given [a type] should [show it as written, in one code element]", () => {
    const { container } = render(
      <Code>{"(event: WheelEvent) => boolean"}</Code>
    )

    strictEqual(container.querySelectorAll("code").length, 1)
    strictEqual(
      container.querySelector("code")?.textContent,
      "(event: WheelEvent) => boolean"
    )
  })

  void test("given [a keyword] should [mark it with the keyword class]", () => {
    const { container } = render(<Code>const answer = 42</Code>)

    strictEqual(container.querySelector(".keyword")?.textContent, "const")
  })
})
