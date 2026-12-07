import { ok } from "node:assert"
import { describe, test } from "node:test"
import { render, screen } from "@testing-library/react"

import { Callout } from "./callout.js"

void describe("src/components/callout/callout :: Callout :: valid", () => {
  void test("given [a variant] should [render a note named by its default title]", () => {
    render(<Callout variant="warning">The import replaces every row.</Callout>)

    ok(screen.getByRole("note", { name: "Warning" }))
  })

  void test("given [a title] should [render a note named by it]", () => {
    render(
      <Callout variant="tip" title="Shortcut">
        Press / to search.
      </Callout>
    )

    ok(screen.getByRole("note", { name: "Shortcut" }))
  })
})
