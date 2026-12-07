import { deepStrictEqual } from "node:assert"
import { afterEach, beforeEach, describe, test } from "node:test"
import { cleanup, renderHook } from "@testing-library/react"

import { useCSSVariables } from "./css-variables.js"

// jsdom computes a custom property set on the element only, not one from a
// sheet. The sheet names the properties, the element sets their values
const addElement = (values: Record<string, string>): HTMLElement => {
  const element = document.createElement("div")

  for (const [name, value] of Object.entries(values)) {
    element.style.setProperty(name, value)
  }

  document.body.append(element)
  return element
}

beforeEach(() => {
  const style = document.createElement("style")
  style.textContent = ".a { --ui-fill: red; --ui-line: blue; --app-gap: 1px }"
  document.head.append(style)
})

afterEach(() => {
  cleanup()
  document.head.replaceChildren()
  document.body.replaceChildren()
})

void describe("src/hooks/css-variables/css-variables :: useCSSVariables :: valid", () => {
  void test("given [an element] should [read each prefixed property it has a value for]", () => {
    const element = addElement({ "--ui-fill": "red", "--app-gap": "1px" })
    const { result } = renderHook(() =>
      useCSSVariables(element, { prefix: "--ui-" })
    )

    deepStrictEqual(result.current, { "--ui-fill": "red" })
  })

  void test("given [a changed dep] should [read the values again]", () => {
    const element = addElement({ "--ui-fill": "red" })
    const { result, rerender } = renderHook(
      ({ theme }) =>
        useCSSVariables(element, { prefix: "--ui-", deps: [theme] }),
      { initialProps: { theme: "dark" } }
    )

    element.style.setProperty("--ui-fill", "black")
    rerender({ theme: "light" })

    deepStrictEqual(result.current, { "--ui-fill": "black" })
  })
})

void describe("src/hooks/css-variables/css-variables :: useCSSVariables :: edge", () => {
  void test("given [no element] should [return no values]", () => {
    const { result } = renderHook(() =>
      useCSSVariables(null, { prefix: "--ui-" })
    )

    deepStrictEqual(result.current, {})
  })
})
