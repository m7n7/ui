import { strictEqual } from "node:assert"
import { afterEach, describe, test } from "node:test"
import { cleanup, render } from "@testing-library/react"

import { Code } from "./code.js"

// node:test does not define a global afterEach, so Testing Library cannot
// clean up after each test on its own
afterEach(cleanup)

void describe("ui/code :: Code :: valid", () => {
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
