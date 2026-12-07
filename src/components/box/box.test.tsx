import { deepStrictEqual, ok } from "node:assert"
import { afterEach, describe, test } from "node:test"
import { cleanup, render, screen, within } from "@testing-library/react"

import { Box } from "./box.js"

void describe("ui/box :: Box :: valid", () => {
  // node:test does not define a global afterEach, so Testing Library cannot
  // clean up after each test on its own
  afterEach(cleanup)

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

  void test("given [a framed footer] should [keep the line glyphs out of the text]", () => {
    render(
      <Box
        title="Sign in"
        titleVariant="legend"
        footer={<a href="#reset">Forgot password?</a>}>
        Body
      </Box>
    )

    const { textContent } = screen.getByRole("group", { name: "Sign in" })

    ok(!/[┤├]/v.test(textContent))
  })
})

void describe("ui/box :: Box :: edge", () => {
  afterEach(cleanup)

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
