import { strictEqual } from "node:assert"
import { describe, test } from "node:test"
import { fireEvent, render, screen } from "@testing-library/react"

import { useKeyboard } from "./keyboard.js"
import { KeyboardLayer } from "../../layer/layer.js"
import { KeyboardProvider } from "../../provider/provider.js"

/** Show the layer useKeyboard reads, with a button that activates it */
const Probe = () => {
  const [{ path, isActive }, activate] = useKeyboard()

  return (
    <button type="button" onClick={activate}>
      {`${path.join(".") || "base"} ${isActive ? "active" : "idle"}`}
    </button>
  )
}

void describe("src/features/keyboard/hooks/keyboard/keyboard :: useKeyboard :: valid", () => {
  void test("given [no layer around it] should [read base, which is always active]", () => {
    render(
      <KeyboardProvider>
        <Probe />
      </KeyboardProvider>
    )

    strictEqual(screen.getByRole("button").textContent, "base active")
  })

  void test("given [a layer around it, then activate] should [read the layer's path, active]", () => {
    render(
      <KeyboardProvider>
        <KeyboardLayer name="workspace">
          <KeyboardLayer name="settings">
            <Probe />
          </KeyboardLayer>
        </KeyboardLayer>
      </KeyboardProvider>
    )

    strictEqual(
      screen.getByRole("button").textContent,
      "workspace.settings idle"
    )

    fireEvent.click(screen.getByRole("button"))

    strictEqual(
      screen.getByRole("button").textContent,
      "workspace.settings active"
    )
  })
})
