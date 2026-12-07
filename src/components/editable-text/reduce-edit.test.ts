import { deepStrictEqual, strictEqual } from "node:assert"
import { describe, test } from "node:test"

import { isConflict, reduceEdit } from "./reduce-edit.js"

void describe("src/components/editable-text/reduce-edit :: reduceEdit :: valid", () => {
  void test("given [an open] should [start an edit from the value]", () => {
    deepStrictEqual(reduceEdit(undefined, { type: "open", value: "Ada" }), {
      base: "Ada",
    })
  })

  void test("given [the first character] should [start the draft from the value the user saw]", () => {
    deepStrictEqual(
      reduceEdit(
        { base: "Ada" },
        { type: "type", text: "Ada L", value: "Ada B" }
      ),
      { base: "Ada B", draft: "Ada L" }
    )
  })

  void test("given [a later character] should [keep the base]", () => {
    deepStrictEqual(
      reduceEdit(
        { base: "Ada", draft: "Ada L" },
        { type: "type", text: "Ada Lo", value: "Ada B" }
      ),
      { base: "Ada", draft: "Ada Lo" }
    )
  })

  void test("given [keep mine] should [move the base to the value and keep the draft]", () => {
    deepStrictEqual(
      reduceEdit(
        { base: "Ada", draft: "Ada L", isDiffShown: true },
        { type: "keepMine", value: "Ada B" }
      ),
      { base: "Ada B", draft: "Ada L", isDiffShown: false }
    )
  })

  void test("given [take theirs] should [drop the draft]", () => {
    deepStrictEqual(
      reduceEdit(
        { base: "Ada", draft: "Ada L" },
        { type: "takeTheirs", value: "Ada B" }
      ),
      { base: "Ada B" }
    )
  })

  void test("given [a toggle of the diff] should [flip it]", () => {
    const shown = reduceEdit({ base: "Ada" }, { type: "toggleDiff" })

    deepStrictEqual(shown, { base: "Ada", isDiffShown: true })
    deepStrictEqual(reduceEdit(shown, { type: "toggleDiff" }), {
      base: "Ada",
      isDiffShown: false,
    })
  })

  void test("given [a close] should [end the edit]", () => {
    strictEqual(
      reduceEdit({ base: "Ada", draft: "Ada L" }, { type: "close" }),
      undefined
    )
  })
})

void describe("src/components/editable-text/reduce-edit :: reduceEdit :: edge", () => {
  void test("given [no edit] should [ignore every action but open]", () => {
    strictEqual(
      reduceEdit(undefined, { type: "type", text: "x", value: "Ada" }),
      undefined
    )
    strictEqual(reduceEdit(undefined, { type: "toggleDiff" }), undefined)
  })
})

void describe("src/components/editable-text/reduce-edit :: isConflict :: valid", () => {
  void test("given [a draft and a changed value] should [return true]", () => {
    strictEqual(isConflict({ base: "Ada", draft: "Ada L" }, "Ada B"), true)
  })

  void test("given [a draft and the same value] should [return false]", () => {
    strictEqual(isConflict({ base: "Ada", draft: "Ada L" }, "Ada"), false)
  })
})

void describe("src/components/editable-text/reduce-edit :: isConflict :: edge", () => {
  void test("given [a changed value and no draft] should [return false]", () => {
    strictEqual(isConflict({ base: "Ada" }, "Ada B"), false)
  })

  void test("given [no edit] should [return false]", () => {
    strictEqual(isConflict(undefined, "Ada"), false)
  })
})
