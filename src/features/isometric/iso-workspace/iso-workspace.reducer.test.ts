import { deepStrictEqual, strictEqual } from "node:assert"
import { describe, test } from "node:test"

import { reduceWorkspace, toInitialState } from "./iso-workspace.reducer.js"
import { ISO_SCENE_SETTINGS } from "../settings.js"

void describe("features/isometric/iso-workspace.reducer :: toInitialState :: valid", () => {
  void test("given [no saved state] should [start in normal mode, every panel closed]", () => {
    const state = toInitialState()

    strictEqual(state.mode, "normal")
    strictEqual(state.selectedBlockId, undefined)
    deepStrictEqual(state.settings, ISO_SCENE_SETTINGS)
    deepStrictEqual(state.panels, {
      isSettingsOpen: false,
      isKeysOpen: false,
      isDebugOpen: false,
    })
  })

  void test("given [part of a saved state] should [keep the rest of the defaults]", () => {
    const state = toInitialState({
      settings: { ...ISO_SCENE_SETTINGS, zoomStep: 0.5 },
      panels: { isSettingsOpen: false, isKeysOpen: false, isDebugOpen: true },
    })

    strictEqual(state.settings.zoomStep, 0.5)
    strictEqual(
      state.settings.selectionColor,
      ISO_SCENE_SETTINGS.selectionColor
    )
    strictEqual(state.panels.isDebugOpen, true)
  })
})

void describe("features/isometric/iso-workspace.reducer :: toInitialState :: edge", () => {
  void test("given [one setting and one panel] should [keep the other defaults]", () => {
    const state = toInitialState({
      settings: { zoomStep: 0.4 },
      panels: { isDebugOpen: true },
    })

    strictEqual(state.settings.zoomStep, 0.4)
    strictEqual(state.settings.angleStep, ISO_SCENE_SETTINGS.angleStep)
    deepStrictEqual(state.panels, {
      isSettingsOpen: false,
      isKeysOpen: false,
      isDebugOpen: true,
    })
  })

  void test("given [a setting set to undefined] should [keep its default]", () => {
    strictEqual(
      toInitialState({ settings: { zoomStep: undefined } }).settings.zoomStep,
      ISO_SCENE_SETTINGS.zoomStep
    )
  })

  void test("given [the planes' colors] should [replace the default list whole]", () => {
    deepStrictEqual(
      toInitialState({
        settings: { planes: [{ id: "domain", gridColor: "light3" }] },
      }).settings.planes,
      [{ id: "domain", gridColor: "light3" }]
    )
  })
})

void describe("features/isometric/iso-workspace.reducer :: reduceWorkspace :: valid", () => {
  void test("given [selectBlock in edit mode] should [select it and return to normal mode]", () => {
    const state = reduceWorkspace(toInitialState({ mode: "edit" }), {
      type: "selectBlock",
      blockId: "user",
    })

    strictEqual(state.selectedBlockId, "user")
    strictEqual(state.mode, "normal")
  })

  void test("given [deleteBlock of the selected block] should [clear the selection]", () => {
    const state = reduceWorkspace(toInitialState({ selectedBlockId: "user" }), {
      type: "deleteBlock",
      blockId: "user",
    })

    strictEqual(state.selectedBlockId, undefined)
  })

  void test("given [togglePanel keys, then debug] should [show both]", () => {
    const keys = reduceWorkspace(toInitialState(), {
      type: "togglePanel",
      panel: "keys",
    })
    const both = reduceWorkspace(keys, { type: "togglePanel", panel: "debug" })

    deepStrictEqual(both.panels, {
      isSettingsOpen: false,
      isKeysOpen: true,
      isDebugOpen: true,
    })
  })

  void test("given [setSettingsOpen] should [open the settings, and keep the other panels]", () => {
    const state = reduceWorkspace(
      toInitialState({
        panels: {
          isSettingsOpen: false,
          isKeysOpen: true,
          isDebugOpen: false,
        },
      }),
      { type: "setSettingsOpen", isOpen: true }
    )

    deepStrictEqual(state.panels, {
      isSettingsOpen: true,
      isKeysOpen: true,
      isDebugOpen: false,
    })
  })
})

void describe("features/isometric/iso-workspace.reducer :: reduceWorkspace :: edge", () => {
  void test("given [deleteBlock of another block] should [return the same state]", () => {
    const state = toInitialState({ selectedBlockId: "user" })

    strictEqual(
      reduceWorkspace(state, { type: "deleteBlock", blockId: "order" }),
      state
    )
  })
})
