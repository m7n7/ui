import { deepStrictEqual, strictEqual } from "node:assert"
import { describe, test } from "node:test"

import {
  findDuplicateKey,
  toActiveEntries,
  toShortcutEntries,
} from "./shortcuts.js"
import type { Shortcut } from "../types.js"

const run = () => undefined
const EDIT: Shortcut = { label: "Edit mode", run }
const CLOSE: Shortcut = { label: "Close", run }
const SETTINGS: Shortcut = { label: "Settings", run }

void describe("src/features/keyboard/utils/shortcuts :: toShortcutEntries :: valid", () => {
  void test("given [a shortcut with two keys] should [list its keys and its layer]", () => {
    deepStrictEqual(
      toShortcutEntries({ "?,F1": SETTINGS }, { layer: "base" }),
      [{ ...SETTINGS, keys: ["?", "F1"], layer: "base" }]
    )
  })
})

void describe("src/features/keyboard/utils/shortcuts :: findDuplicateKey :: valid", () => {
  void test("given [different keys] should [find none]", () => {
    strictEqual(findDuplicateKey([{ e: EDIT }, { Escape: CLOSE }]), undefined)
  })

  void test("given [one key in two sets] should [return it, with both labels]", () => {
    deepStrictEqual(findDuplicateKey([{ e: EDIT }, { "x,e": CLOSE }]), {
      key: "e",
      labels: ["Edit mode", "Close"],
    })
  })
})

void describe("src/features/keyboard/utils/shortcuts :: findDuplicateKey :: edge", () => {
  void test("given [one key twice in one shortcut] should [return it]", () => {
    deepStrictEqual(findDuplicateKey([{ "e,e": EDIT }]), {
      key: "e",
      labels: ["Edit mode", "Edit mode"],
    })
  })
})

void describe("src/features/keyboard/utils/shortcuts :: toActiveEntries :: valid", () => {
  void test("given [active and base entries] should [list the active ones first]", () => {
    const active = toShortcutEntries({ Escape: CLOSE }, { layer: "settings" })
    const base = toShortcutEntries({ "?": SETTINGS }, { layer: "base" })

    deepStrictEqual(toActiveEntries(active, base), [...active, ...base])
  })
})

void describe("src/features/keyboard/utils/shortcuts :: toActiveEntries :: edge", () => {
  void test("given [a base key the active layer uses] should [drop that key from base's entry]", () => {
    const active = toShortcutEntries({ "?": CLOSE }, { layer: "settings" })
    const base = toShortcutEntries({ "?,F1": SETTINGS }, { layer: "base" })

    deepStrictEqual(
      toActiveEntries(active, base).map(({ keys, label }) => ({ keys, label })),
      [
        { keys: ["?"], label: "Close" },
        { keys: ["F1"], label: "Settings" },
      ]
    )
  })

  void test("given [every key of a base entry shadowed] should [drop the entry]", () => {
    const active = toShortcutEntries({ "?": CLOSE }, { layer: "settings" })
    const base = toShortcutEntries({ "?": SETTINGS }, { layer: "base" })

    deepStrictEqual(
      toActiveEntries(active, base).map(({ label }) => label),
      ["Close"]
    )
  })
})
