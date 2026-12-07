import { deepStrictEqual, ok, strictEqual } from "node:assert"
import { describe, test } from "node:test"
import { fireEvent, render, screen } from "@testing-library/react"

import { Disclosure } from "./disclosure.js"

void describe("src/components/disclosure/disclosure :: Disclosure :: valid", () => {
  void test("given [isOpen true] should [show the body]", () => {
    render(
      <Disclosure title="Properties" isOpen={true} onChange={() => undefined}>
        <p>name, comment</p>
      </Disclosure>
    )

    ok(screen.getByText("name, comment"))
    strictEqual(
      screen
        .getByRole("button", { name: "Properties" })
        .getAttribute("aria-expanded"),
      "true"
    )
  })

  void test("given [a click on the summary] should [report true through onChange, and keep the body hidden until the parent passes isOpen]", () => {
    const changes: boolean[] = []
    render(
      <Disclosure
        title="Properties"
        isOpen={false}
        onChange={isOpen => changes.push(isOpen)}>
        <p>name, comment</p>
      </Disclosure>
    )

    fireEvent.click(screen.getByRole("button", { name: "Properties" }))

    deepStrictEqual(changes, [true])
    strictEqual(screen.queryByText("name, comment"), null)
    strictEqual(
      screen
        .getByRole("button", { name: "Properties" })
        .getAttribute("aria-expanded"),
      "false"
    )
  })
})
