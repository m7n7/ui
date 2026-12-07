import { deepStrictEqual, strictEqual } from "node:assert"
import { describe, test } from "node:test"
import { fireEvent, render, screen } from "@testing-library/react"

import { Switch } from "./switch.js"

void describe("src/components/switch/switch :: Switch :: valid", () => {
  void test("given [isChecked true] should [show the switch on]", () => {
    render(
      <Switch isChecked={true} onChange={() => undefined}>
        Smooth zoom
      </Switch>
    )

    strictEqual(
      screen
        .getByRole("switch", { name: "Smooth zoom" })
        .getAttribute("aria-checked"),
      "true"
    )
  })

  void test("given [a click] should [report true through onChange, and stay off until the parent passes isChecked]", () => {
    const changes: boolean[] = []
    render(
      <Switch isChecked={false} onChange={isChecked => changes.push(isChecked)}>
        Smooth zoom
      </Switch>
    )

    fireEvent.click(screen.getByRole("switch", { name: "Smooth zoom" }))

    deepStrictEqual(changes, [true])
    strictEqual(
      screen
        .getByRole("switch", { name: "Smooth zoom" })
        .getAttribute("aria-checked"),
      "false"
    )
  })
})
