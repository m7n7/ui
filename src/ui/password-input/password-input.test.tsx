import { strictEqual } from "node:assert"
import { afterEach, describe, test } from "node:test"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"

import { PasswordInput } from "./password-input.js"

const findToggle = () => screen.getByRole("button", { name: "Show password" })

void describe("ui/password-input :: PasswordInput :: valid", () => {
  // node:test does not define a global afterEach, so Testing Library cannot
  // clean up after each test on its own
  afterEach(cleanup)

  void test("given [no click] should [hide the password]", () => {
    render(<PasswordInput aria-label="Password" defaultValue="gruvbox" />)

    strictEqual(
      screen.getByLabelText("Password").getAttribute("type"),
      "password"
    )
    strictEqual(findToggle().getAttribute("aria-pressed"), "false")
  })

  void test("given [a click on the toggle] should [show the password as text]", () => {
    render(<PasswordInput aria-label="Password" defaultValue="gruvbox" />)

    fireEvent.click(findToggle())

    strictEqual(
      screen.getByRole("textbox", { name: "Password" }).getAttribute("type"),
      "text"
    )
    strictEqual(findToggle().getAttribute("aria-pressed"), "true")
  })

  void test("given [two clicks on the toggle] should [hide the password again]", () => {
    render(<PasswordInput aria-label="Password" defaultValue="gruvbox" />)

    fireEvent.click(findToggle())
    fireEvent.click(findToggle())

    strictEqual(
      screen.getByLabelText("Password").getAttribute("type"),
      "password"
    )
  })
})

void describe("ui/password-input :: PasswordInput :: edge", () => {
  afterEach(cleanup)

  void test("given [disabled] should [disable the toggle too]", () => {
    render(<PasswordInput aria-label="Password" disabled={true} />)

    strictEqual((findToggle() as HTMLButtonElement).disabled, true)
  })
})
