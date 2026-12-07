import { deepStrictEqual, ok, strictEqual } from "node:assert"
import { describe, test } from "node:test"
import { fireEvent, render, screen } from "@testing-library/react"

import { Tabs } from "./tabs.js"

const TABS = [
  { value: "theme", label: "Theme", content: <p>Theme fields</p> },
  { value: "grid", label: "Grid", content: <p>Grid fields</p> },
]

void describe("src/components/tabs/tabs :: Tabs :: valid", () => {
  void test("given [a value] should [show the selected tab and its panel]", () => {
    render(
      <Tabs
        aria-label="Settings"
        tabs={TABS}
        value="grid"
        onChange={() => undefined}
      />
    )

    strictEqual(
      screen.getByRole("tab", { name: "Grid" }).getAttribute("aria-selected"),
      "true"
    )
    ok(screen.getByText("Grid fields"))
    strictEqual(screen.queryByText("Theme fields"), null)
  })

  void test("given [a click on another tab] should [report its value through onChange, and keep the old panel until the parent passes value]", () => {
    const changes: string[] = []
    render(
      <Tabs
        aria-label="Settings"
        tabs={TABS}
        value="grid"
        onChange={value => changes.push(value)}
      />
    )

    fireEvent.click(screen.getByRole("tab", { name: "Theme" }))

    deepStrictEqual(changes, ["theme"])
    strictEqual(
      screen.getByRole("tab", { name: "Grid" }).getAttribute("aria-selected"),
      "true"
    )
    ok(screen.getByText("Grid fields"))
    strictEqual(screen.queryByText("Theme fields"), null)
  })
})
