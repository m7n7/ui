import { deepStrictEqual, strictEqual } from "node:assert"
import { afterEach, describe, test } from "node:test"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"

import { KeyBar } from "./key-bar.js"
import { useKeyboard } from "../../hooks/keyboard/keyboard.js"
import { KeyboardLayer } from "../../layer/layer.js"
import { KeyboardProvider } from "../../provider/provider.js"

const run = () => {}

/** Bind the site-wide keys, in base */
const Base = () => {
  useKeyboard({
    "?,F1": { label: "Settings", run },
    "/": { label: "Search", run },
  })

  return null
}

const renderBar = () =>
  render(
    <KeyboardProvider>
      <Base />
      <KeyboardLayer
        name="workspace"
        shortcuts={{
          "Escape": { label: "Normal mode", run },
          "/": { label: "Find a block", run },
        }}>
        <button type="button">Scene</button>
      </KeyboardLayer>
      <KeyBar />
    </KeyboardProvider>
  )

/** Read each list of the bar, as the text of its items */
const readLists = () =>
  screen
    .getAllByRole("list")
    .map(list => [...list.querySelectorAll("li")].map(item => item.textContent))

// node:test has no global afterEach for @testing-library to hook into
afterEach(cleanup)

void describe("features/keyboard/ui/key-bar :: KeyBar :: valid", () => {
  void test("given [no layer active] should [show base's shortcuts only, by their first key]", () => {
    renderBar()

    deepStrictEqual(readLists(), [[], ["? Settings", "/ Search"]])
  })

  void test("given [a layer active] should [show its path, its shortcuts, then base's it does not shadow]", () => {
    renderBar()

    fireEvent.focus(screen.getByRole("button", { name: "Scene" }))

    strictEqual(screen.getByText("workspace").tagName, "SPAN")
    deepStrictEqual(readLists(), [
      ["Esc Normal mode", "/ Find a block"],
      ["? Settings"],
    ])
  })
})
