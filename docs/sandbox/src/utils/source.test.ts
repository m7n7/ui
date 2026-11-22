import { strictEqual } from "node:assert"
import { describe, test } from "node:test"

import { findCommentSummary } from "./source.ts"

const SOURCE = [
  'type ButtonSize = "sm" | "lg"',
  "",
  "/**",
  " * Props for the Button component.",
  " */",
  "type ButtonProps = {",
  "  size?: ButtonSize",
  "}",
  "",
  "/**",
  " * Button with two sizes. Pass `size` to pick",
  " * one.",
  " *",
  " * @example",
  ' * <Button size="sm" />',
  " */",
  "const Button: FC<ButtonProps> = () => null",
].join("\n")

void describe("docs/sandbox/utils/source :: findCommentSummary :: valid", () => {
  void test("given [a comment above the const] should [return its text up to the first blank line, on one line]", () => {
    strictEqual(
      findCommentSummary(SOURCE, "Button"),
      "Button with two sizes. Pass `size` to pick one."
    )
  })
})

void describe("docs/sandbox/utils/source :: findCommentSummary :: edge", () => {
  void test("given [a const with no comment] should [return an empty string]", () => {
    strictEqual(findCommentSummary("const Button = () => null", "Button"), "")
  })
})
