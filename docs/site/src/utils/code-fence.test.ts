import { deepStrictEqual } from "node:assert"
import { describe, test } from "node:test"

import { findCodeFence } from "./code-fence.ts"

void describe("docs/site/src/utils/code-fence :: findCodeFence :: valid", () => {
  void test("given [a fenced block with a language] should [give the language and the code inside]", () => {
    deepStrictEqual(findCodeFence("```tsx\n<Box>\n  a\n</Box>\n```"), {
      language: "tsx",
      code: "<Box>\n  a\n</Box>",
    })
  })
})

void describe("docs/site/src/utils/code-fence :: findCodeFence :: edge", () => {
  void test("given [a fence with no language] should [give an empty language]", () => {
    deepStrictEqual(findCodeFence("```\nls\n```"), { language: "", code: "ls" })
  })

  void test("given [a fence with a meta after the language] should [give the language alone]", () => {
    deepStrictEqual(findCodeFence('```css title="a.css"\na {}\n```'), {
      language: "css",
      code: "a {}",
    })
  })
})

void describe("docs/site/src/utils/code-fence :: findCodeFence :: invalid", () => {
  void test("given [code with no fence] should [give undefined]", () => {
    deepStrictEqual(findCodeFence("<Box />"), undefined)
  })

  void test("given [an opening fence with no closing one] should [give undefined]", () => {
    deepStrictEqual(findCodeFence("```tsx\n<Box />"), undefined)
  })
})
