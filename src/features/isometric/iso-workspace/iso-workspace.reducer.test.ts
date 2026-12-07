import { deepStrictEqual, strictEqual } from "node:assert"
import { describe, test } from "node:test"

import {
  reduceIsoWorkspace,
  toIsoWorkspaceState,
} from "./iso-workspace.reducer.js"
import { ISO_SCENE_SETTINGS } from "../settings.js"
import type { IsoBlock } from "../types.js"

const BLOCKS: IsoBlock[] = [
  { id: "user", planeId: "domain", x: 0, y: 0 },
  { id: "order", planeId: "domain", x: 2, y: 1 },
]

void describe("src/features/isometric/iso-workspace/iso-workspace.reducer :: toIsoWorkspaceState :: valid", () => {
  void test("given [no saved state] should [start in normal mode, every panel closed]", () => {
    const state = toIsoWorkspaceState(BLOCKS)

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
    const state = toIsoWorkspaceState(BLOCKS, {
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

void describe("src/features/isometric/iso-workspace/iso-workspace.reducer :: toIsoWorkspaceState :: edge", () => {
  void test("given [one setting and one panel] should [keep the other defaults]", () => {
    const state = toIsoWorkspaceState(BLOCKS, {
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
      toIsoWorkspaceState(BLOCKS, { settings: { zoomStep: undefined } })
        .settings.zoomStep,
      ISO_SCENE_SETTINGS.zoomStep
    )
  })

  void test("given [the planes' colors] should [replace the default list whole]", () => {
    deepStrictEqual(
      toIsoWorkspaceState(BLOCKS, {
        settings: { planes: [{ id: "domain", gridColor: "light3" }] },
      }).settings.planes,
      [{ id: "domain", gridColor: "light3" }]
    )
  })
})

void describe("src/features/isometric/iso-workspace/iso-workspace.reducer :: reduceIsoWorkspace :: valid", () => {
  void test("given [selectBlock in edit mode] should [select it and return to normal mode]", () => {
    const state = reduceIsoWorkspace(
      toIsoWorkspaceState(BLOCKS, { mode: "edit" }),
      {
        type: "selectBlock",
        blockId: "user",
      }
    )

    strictEqual(state.selectedBlockId, "user")
    strictEqual(state.mode, "normal")
  })

  void test("given [deleteBlock of the selected block] should [clear the selection]", () => {
    const state = reduceIsoWorkspace(
      toIsoWorkspaceState(BLOCKS, { selectedBlockId: "user" }),
      {
        type: "deleteBlock",
        blockId: "user",
      }
    )

    strictEqual(state.selectedBlockId, undefined)
  })

  void test("given [togglePanel keys, then debug] should [show both]", () => {
    const keys = reduceIsoWorkspace(toIsoWorkspaceState(BLOCKS), {
      type: "togglePanel",
      panel: "keys",
    })
    const both = reduceIsoWorkspace(keys, {
      type: "togglePanel",
      panel: "debug",
    })

    deepStrictEqual(both.panels, {
      isSettingsOpen: false,
      isKeysOpen: true,
      isDebugOpen: true,
    })
  })

  void test("given [setSettingsOpen] should [open the settings, and keep the other panels]", () => {
    const state = reduceIsoWorkspace(
      toIsoWorkspaceState(BLOCKS, {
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

  void test("given [selectBlock of a block] should [leave the camera alone]", () => {
    const before = toIsoWorkspaceState(BLOCKS, { camera: { zoom: 2 } })
    const state = reduceIsoWorkspace(before, {
      type: "selectBlock",
      blockId: "order",
    })

    deepStrictEqual(state.camera, before.camera)
  })

  void test("given [a camera action] should [change the camera, and keep the rest]", () => {
    const before = toIsoWorkspaceState(BLOCKS, { mode: "edit" })
    const state = reduceIsoWorkspace(before, {
      type: "camera",
      action: { type: "setZoom", zoom: 2 },
    })

    strictEqual(state.camera.zoom, 2)
    strictEqual(state.mode, "edit")
  })
})

void describe("src/features/isometric/iso-workspace/iso-workspace.reducer :: reduceIsoWorkspace :: edge", () => {
  void test("given [deleteBlock of another block] should [return the same state]", () => {
    const state = toIsoWorkspaceState(BLOCKS, { selectedBlockId: "user" })

    strictEqual(
      reduceIsoWorkspace(state, { type: "deleteBlock", blockId: "order" }),
      state
    )
  })
})
