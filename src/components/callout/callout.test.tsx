import { ok } from "node:assert"
import { afterEach, describe, test } from "node:test"
import { cleanup, render, screen } from "@testing-library/react"

import { Callout } from "./callout.js"

void describe("ui/callout :: Callout :: valid", () => {
  // node:test does not define a global afterEach, so Testing Library cannot
  // clean up after each test on its own
  afterEach(cleanup)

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
