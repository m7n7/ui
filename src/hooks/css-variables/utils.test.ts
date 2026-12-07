import { deepStrictEqual } from "node:assert"
import { afterEach, describe, test } from "node:test"

import { findCustomPropertyNames } from "./utils.js"

const addStyleSheet = (css: string): void => {
  const style = document.createElement("style")
  style.textContent = css
  document.head.append(style)
}

void describe("src/hooks/css-variables/utils :: findCustomPropertyNames :: valid", () => {
  afterEach(() => {
    document.head.replaceChildren()
  })

  void test("given [a sheet with prefixed names] should [return them once, in order]", () => {
    addStyleSheet(
      ".a { --ui-gap: 1px; color: red; --ui-row: 2px } .b { --ui-gap: 3px }"
    )

    deepStrictEqual(findCustomPropertyNames("--ui-"), ["--ui-gap", "--ui-row"])
  })

  void test("given [names inside @layer and @scope] should [find them]", () => {
    addStyleSheet("@layer ui { @scope (.root) { .a { --ui-fill: red } } }")

    deepStrictEqual(findCustomPropertyNames("--ui-"), ["--ui-fill"])
  })
})

void describe("src/hooks/css-variables/utils :: findCustomPropertyNames :: edge", () => {
  afterEach(() => {
    document.head.replaceChildren()
  })

  void test("given [no name with the prefix] should [return an empty list]", () => {
    addStyleSheet(".a { --app-gap: 1px }")

    deepStrictEqual(findCustomPropertyNames("--ui-"), [])
  })
})
