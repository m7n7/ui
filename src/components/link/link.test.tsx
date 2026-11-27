import { ok, strictEqual } from "node:assert"
import { afterEach, describe, test } from "node:test"
import { cleanup, render, screen } from "@testing-library/react"

import { Link } from "./link.js"

void describe("ui/link :: Link :: valid", () => {
  // node:test does not define a global afterEach, so Testing Library cannot
  // clean up after each test on its own
  afterEach(cleanup)

  void test("given [a button variant] should [draw the link in the look of a button]", () => {
    render(
      <Link variant="solid" href="/docs">
        Docs
      </Link>
    )

    const link = screen.getByRole("link", { name: "Docs" })

    strictEqual(link.getAttribute("href"), "/docs")
    strictEqual(link.getAttribute("type"), null)
    ok(link.classList.contains("variant-solid"))
  })
})
