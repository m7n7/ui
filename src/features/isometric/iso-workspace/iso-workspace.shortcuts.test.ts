import { deepStrictEqual, strictEqual } from "node:assert"
import { describe, test } from "node:test"

import { toSceneShortcuts } from "./iso-workspace.shortcuts.js"
import { ISO_WORKSPACE_LABELS } from "../labels.js"

const noop = () => {}

/** The bound keys, sorted: an object lists `"0"` first, as an integer key */
const readKeys = (shortcuts: object) => Object.keys(shortcuts).toSorted()

const ALL_HANDLERS = {
  labels: ISO_WORKSPACE_LABELS,
  onModeChange: noop,
  onClearSelection: noop,
  onDelete: noop,
  onHome: noop,
  onKeys: noop,
}

void describe("src/features/isometric/iso-workspace/iso-workspace.shortcuts :: toSceneShortcuts :: valid", () => {
  void test("given [normal mode, no selection] should [bind e, 0 and ?]", () => {
    deepStrictEqual(
      readKeys(
        toSceneShortcuts({
          ...ALL_HANDLERS,
          mode: "normal",
          hasSelection: false,
        })
      ),
      ["0", "?", "e"]
    )
  })

  void test("given [normal mode, a selection] should [bind Esc to clear it]", () => {
    const shortcuts = toSceneShortcuts({
      ...ALL_HANDLERS,
      mode: "normal",
      hasSelection: true,
    })

    strictEqual(shortcuts["Escape"]?.label, ISO_WORKSPACE_LABELS.clearSelection)
  })

  void test("given [edit mode] should [bind Esc, x, 0 and ?, not e]", () => {
    deepStrictEqual(
      readKeys(
        toSceneShortcuts({ ...ALL_HANDLERS, mode: "edit", hasSelection: true })
      ),
      ["0", "?", "Escape", "x"]
    )
  })
})

void describe("src/features/isometric/iso-workspace/iso-workspace.shortcuts :: toSceneShortcuts :: edge", () => {
  void test("given [no handlers] should [bind only 0]", () => {
    deepStrictEqual(
      readKeys(
        toSceneShortcuts({
          labels: ISO_WORKSPACE_LABELS,
          mode: "edit",
          hasSelection: true,
          onHome: noop,
        })
      ),
      ["0"]
    )
  })
})
