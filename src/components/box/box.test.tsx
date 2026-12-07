import { deepStrictEqual, ok } from "node:assert"
import { describe, test } from "node:test"
import { render, screen, within } from "@testing-library/react"

import { Box } from "./box.js"

void describe("src/components/box/box :: Box :: valid", () => {
  void test("given [a footer of two links] should [render each link in the box]", () => {
    render(
      <Box
        title="Sign in"
        titleVariant="legend"
        footer={
          <>
            <a href="#reset">Forgot password?</a>
            <a href="#register">Create an account</a>
          </>
        }>
        Body
      </Box>
    )

    const box = within(screen.getByRole("group", { name: "Sign in" }))

    ok(box.getByRole("link", { name: "Forgot password?" }))
    ok(box.getByRole("link", { name: "Create an account" }))
  })
})

void describe("src/components/box/box :: Box :: edge", () => {
  void test("given [a false and a null child in the footer] should [not render an item for them]", () => {
    render(
      <Box
        title="Sign in"
        titleVariant="legend"
        footer={
          <>
            {false}
            {null}
            <a href="#reset">Forgot password?</a>
          </>
        }>
        Body
      </Box>
    )

    const link = screen.getByRole("link", { name: "Forgot password?" })

    deepStrictEqual(link.parentElement?.parentElement?.childElementCount, 1)
  })
})
