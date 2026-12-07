import { deepStrictEqual, strictEqual } from "node:assert"
import { afterEach, describe, mock, test } from "node:test"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"

import { CodeBlock } from "./code-block.js"

void describe("ui/code-block :: CodeBlock :: valid", () => {
  // node:test does not define a global afterEach, so Testing Library cannot
  // clean up after each test on its own
  afterEach(cleanup)

  void test("given [code] should [show it as written]", () => {
    const code = "const answer = 42\n\n// the answer"
    const { container } = render(<CodeBlock>{code}</CodeBlock>)

    strictEqual(container.querySelector("code")?.textContent, code)
  })

  void test("given [a keyword] should [mark it with the keyword class]", () => {
    const { container } = render(<CodeBlock>const answer = 42</CodeBlock>)

    strictEqual(container.querySelector(".keyword")?.textContent, "const")
  })

  void test("given [a marked line] should [show it without the mark, as highlighted]", () => {
    const { container } = render(
      <CodeBlock>{"const a = 1\nconst b = 2 // [!code highlight]"}</CodeBlock>
    )
    const highlighted = container.querySelectorAll(".is-highlighted")

    strictEqual(
      container.querySelector("code")?.textContent,
      "const a = 1\nconst b = 2"
    )
    strictEqual(highlighted.length, 1)
    strictEqual(highlighted[0]?.textContent, "const b = 2")
  })

  void test("given [hasLineNumbers] should [number each line, from 1]", () => {
    const { container } = render(
      <CodeBlock hasLineNumbers={true}>{"a\nb\nc"}</CodeBlock>
    )

    deepStrictEqual(
      [...container.querySelectorAll(".line-number")].map(
        number => number.textContent
      ),
      ["1 ", "2 ", "3 "]
    )
  })

  void test("given [no title row, with a title] should [show the title as a comment above the code]", () => {
    const { container } = render(
      <CodeBlock title="icons.tsx" hasTitleRow={false}>
        const a = 1
      </CodeBlock>
    )

    strictEqual(
      container.querySelector("code")?.textContent,
      "// icons.tsx\nconst a = 1"
    )
    strictEqual(screen.queryByText("tsx"), null)
  })

  void test("given [no title row, a title and line numbers] should [leave the title's gutter empty]", () => {
    const { container } = render(
      <CodeBlock
        title="save.css"
        language="css"
        hasTitleRow={false}
        hasLineNumbers={true}>
        {"a {}"}
      </CodeBlock>
    )

    strictEqual(
      container.querySelector("code")?.textContent,
      "  /* save.css */\n1 a {}"
    )
  })

  void test("given [more lines than maxLines] should [offer to expand the lines it hides]", () => {
    render(<CodeBlock maxLines={2}>{"a\nb\nc\nd\ne"}</CodeBlock>)

    strictEqual(
      screen
        .getByRole("button", { name: "Expand 3 more lines" })
        .getAttribute("aria-expanded"),
      "false"
    )
  })

  void test("given [a click on Expand] should [show every line, and no button]", () => {
    const { container } = render(
      <CodeBlock maxLines={2}>{"a\nb\nc"}</CodeBlock>
    )

    fireEvent.click(screen.getByRole("button", { name: "Expand 1 more line" }))

    strictEqual(screen.queryByRole("button", { name: /^Expand/ }), null)
    strictEqual(container.querySelector(".is-cut"), null)
  })

  void test("given [no more lines than maxLines] should [show no Expand button]", () => {
    render(<CodeBlock maxLines={3}>{"a\nb\nc"}</CodeBlock>)

    strictEqual(screen.queryByRole("button", { name: /^Expand/ }), null)
  })

  void test("given [a title and a language] should [show both in the title row]", () => {
    render(
      <CodeBlock title="index.css" language="css">
        {"body { margin: 0 }"}
      </CodeBlock>
    )

    strictEqual(screen.getByText("index.css").textContent, "index.css")
    strictEqual(screen.getByText("css").textContent, "css")
  })

  void test("given [a click on Copy] should [copy the code and say Copied]", async () => {
    const writeText = mock.fn(async (_text: string) => {})
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    })

    render(<CodeBlock>const answer = 42</CodeBlock>)
    fireEvent.click(screen.getByRole("button", { name: "Copy" }))

    await screen.findByRole("button", { name: "Copied" })
    deepStrictEqual(
      writeText.mock.calls.map(call => call.arguments),
      [["const answer = 42"]]
    )
  })

  void test("given [a click on Copy, with the title and line numbers in the code] should [copy the code only]", async () => {
    const writeText = mock.fn(async (_text: string) => {})
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    })

    render(
      <CodeBlock title="answer.ts" hasTitleRow={false} hasLineNumbers={true}>
        const answer = 42
      </CodeBlock>
    )
    fireEvent.click(screen.getByRole("button", { name: "Copy" }))

    await screen.findByRole("button", { name: "Copied" })
    deepStrictEqual(
      writeText.mock.calls.map(call => call.arguments),
      [["const answer = 42"]]
    )
  })

  void test("given [a click on Copy, on marked code] should [copy the code without the marks]", async () => {
    const writeText = mock.fn(async (_text: string) => {})
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    })

    render(<CodeBlock>const answer = 42 // [!code highlight]</CodeBlock>)
    fireEvent.click(screen.getByRole("button", { name: "Copy" }))

    await screen.findByRole("button", { name: "Copied" })
    deepStrictEqual(
      writeText.mock.calls.map(call => call.arguments),
      [["const answer = 42"]]
    )
  })
})
