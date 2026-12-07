import { strictEqual } from "node:assert"
import { describe, test } from "node:test"
import { render, screen } from "@testing-library/react"

import { Heading } from "./heading.js"

void describe("src/components/heading/heading :: Heading :: valid", () => {
  void test("given [a level] should [render the heading of that rank]", () => {
    render(<Heading level={2}>Props</Heading>)

    strictEqual(
      screen.getByRole("heading", { level: 2, name: "Props" }).tagName,
      "H2"
    )
  })

  void test("given [an id] should [set it on the heading]", () => {
    render(
      <Heading level={1} id="button">
        Button
      </Heading>
    )

    strictEqual(screen.getByRole("heading", { name: "Button" }).id, "button")
  })
})
