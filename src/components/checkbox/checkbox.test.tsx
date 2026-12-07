import { deepStrictEqual, strictEqual } from "node:assert"
import { describe, test } from "node:test"
import { fireEvent, render, screen } from "@testing-library/react"

import { Checkbox, CheckboxGroup } from "./checkbox.js"

void describe("src/components/checkbox/checkbox :: Checkbox :: valid", () => {
  void test("given [isChecked true] should [show the box checked]", () => {
    render(
      <Checkbox isChecked={true} onChange={() => undefined}>
        Grid
      </Checkbox>
    )

    strictEqual(
      screen
        .getByRole("checkbox", { name: "Grid" })
        .getAttribute("aria-checked"),
      "true"
    )
  })

  void test("given [a click] should [report true through onChange, and stay unchecked until the parent passes isChecked]", () => {
    const changes: boolean[] = []
    render(
      <Checkbox
        isChecked={false}
        onChange={isChecked => changes.push(isChecked)}>
        Grid
      </Checkbox>
    )

    fireEvent.click(screen.getByRole("checkbox", { name: "Grid" }))

    deepStrictEqual(changes, [true])
    strictEqual(
      screen
        .getByRole("checkbox", { name: "Grid" })
        .getAttribute("aria-checked"),
      "false"
    )
  })
})

void describe("src/components/checkbox/checkbox :: CheckboxGroup :: valid", () => {
  void test("given [a value] should [show its options checked]", () => {
    render(
      <CheckboxGroup label="Show" value={["grid"]} onChange={() => undefined}>
        <Checkbox value="grid">Grid</Checkbox>
        <Checkbox value="baseline">Baseline</Checkbox>
      </CheckboxGroup>
    )

    strictEqual(
      screen
        .getByRole("checkbox", { name: "Grid" })
        .getAttribute("aria-checked"),
      "true"
    )
    strictEqual(
      screen
        .getByRole("checkbox", { name: "Baseline" })
        .getAttribute("aria-checked"),
      "false"
    )
  })

  void test("given [a click] should [report the next values through onChange, and show nothing new until the parent passes value]", () => {
    const changes: string[][] = []
    render(
      <CheckboxGroup
        label="Show"
        value={["grid"]}
        onChange={value => changes.push(value)}>
        <Checkbox value="grid">Grid</Checkbox>
        <Checkbox value="baseline">Baseline</Checkbox>
      </CheckboxGroup>
    )

    fireEvent.click(screen.getByRole("checkbox", { name: "Baseline" }))

    deepStrictEqual(changes, [["grid", "baseline"]])
    strictEqual(
      screen
        .getByRole("checkbox", { name: "Baseline" })
        .getAttribute("aria-checked"),
      "false"
    )
  })
})
