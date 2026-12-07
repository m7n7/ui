import { ok } from "node:assert"
import { describe, test } from "node:test"
import { render, screen } from "@testing-library/react"

import { Link } from "./link.js"

void describe("src/components/link/link :: Link :: valid", () => {
  void test("given [a button variant] should [draw the link in the look of a button]", () => {
    render(
      <Link variant="solid" href="/docs">
        Docs
      </Link>
    )

    const link = screen.getByRole("link", { name: "Docs" })

    ok(link.classList.contains("variant-solid"))
  })
})
