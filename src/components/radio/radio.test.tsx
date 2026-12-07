import { deepStrictEqual, strictEqual } from "node:assert"
import { describe, test } from "node:test"
import { fireEvent, render, screen } from "@testing-library/react"

import { Radio, RadioGroup } from "./radio.js"

void describe("src/components/radio/radio :: RadioGroup :: valid", () => {
  void test("given [a value] should [show its option picked]", () => {
    render(
      <RadioGroup label="Cardinality" value="one" onChange={() => undefined}>
        <Radio value="one">One</Radio>
        <Radio value="many">Many</Radio>
      </RadioGroup>
    )

    strictEqual(
      screen.getByRole("radio", { name: "One" }).getAttribute("aria-checked"),
      "true"
    )
    strictEqual(
      screen.getByRole("radio", { name: "Many" }).getAttribute("aria-checked"),
      "false"
    )
  })

  void test("given [a click on another option] should [report its value through onChange, and keep the old pick until the parent passes value]", () => {
    const changes: string[] = []
    render(
      <RadioGroup
        label="Cardinality"
        value="one"
        onChange={value => changes.push(value)}>
        <Radio value="one">One</Radio>
        <Radio value="many">Many</Radio>
      </RadioGroup>
    )

    fireEvent.click(screen.getByRole("radio", { name: "Many" }))

    deepStrictEqual(changes, ["many"])
    strictEqual(
      screen.getByRole("radio", { name: "One" }).getAttribute("aria-checked"),
      "true"
    )
    strictEqual(
      screen.getByRole("radio", { name: "Many" }).getAttribute("aria-checked"),
      "false"
    )
  })
})
