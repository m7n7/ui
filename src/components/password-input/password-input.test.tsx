import { strictEqual } from "node:assert"
import { describe, test } from "node:test"
import { fireEvent, render, screen } from "@testing-library/react"

import { PasswordInput } from "./password-input.js"

const getToggle = () =>
  screen.getByRole<HTMLButtonElement>("button", { name: "Show password" })

void describe("src/components/password-input/password-input :: PasswordInput :: valid", () => {
  void test("given [no click, a click, then a second click on the toggle] should [hide, show, then hide the password]", () => {
    render(<PasswordInput aria-label="Password" defaultValue="gruvbox" />)

    strictEqual(
      screen.getByLabelText("Password").getAttribute("type"),
      "password",
      "hidden at first"
    )
    strictEqual(getToggle().getAttribute("aria-pressed"), "false")

    fireEvent.click(getToggle())

    strictEqual(
      screen.getByRole("textbox", { name: "Password" }).getAttribute("type"),
      "text",
      "shown after one click"
    )
    strictEqual(getToggle().getAttribute("aria-pressed"), "true")

    fireEvent.click(getToggle())

    strictEqual(
      screen.getByLabelText("Password").getAttribute("type"),
      "password",
      "hidden after two clicks"
    )
  })
})

void describe("src/components/password-input/password-input :: PasswordInput :: edge", () => {
  void test("given [disabled] should [disable the toggle too]", () => {
    render(<PasswordInput aria-label="Password" disabled={true} />)

    strictEqual(getToggle().disabled, true)
  })
})
