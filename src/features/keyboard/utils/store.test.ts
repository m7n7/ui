import { strictEqual } from "node:assert"
import { describe, test } from "node:test"

import { buildKeyboardStore, toActiveShortcuts } from "./store.js"
import type { Shortcut, Shortcuts } from "../types.js"

const run = () => undefined
const EDIT: Shortcut = { label: "Edit mode", run }
const CLOSE: Shortcut = { label: "Close", run }
const SETTINGS: Shortcut = { label: "Settings", run }

/**
 * Build a store with an active layer and base, each with its shortcuts
 */
const buildStore = ({
  active,
  base,
}: {
  active: Shortcuts
  base: Shortcuts
}) => {
  const store = buildKeyboardStore()

  store.setLayer("settings", { name: "settings", parentId: undefined })
  store.addBinding("active", {
    layerId: "settings",
    layerName: "settings",
    readShortcuts: () => active,
  })
  store.addBinding("base", {
    layerId: undefined,
    layerName: "base",
    readShortcuts: () => base,
  })
  store.activate("settings")

  return store
}

/** The label of the shortcut a key runs, as the provider finds it */
const findLabel = (store: ReturnType<typeof buildStore>, key: string) =>
  toActiveShortcuts(store.getState()).find(entry => entry.keys.includes(key))
    ?.label

void describe("features/keyboard/utils/store :: toActiveShortcuts :: valid", () => {
  void test("given [a key of the active layer] should [return its shortcut]", () => {
    const store = buildStore({
      active: { Escape: CLOSE },
      base: { "?": SETTINGS },
    })

    strictEqual(findLabel(store, "Escape"), "Close")
  })

  void test("given [a key only base binds] should [return base's shortcut]", () => {
    const store = buildStore({
      active: { Escape: CLOSE },
      base: { "?": SETTINGS },
    })

    strictEqual(findLabel(store, "?"), "Settings")
  })

  void test("given [a key both bind] should [return the active layer's]", () => {
    const store = buildStore({
      active: { "?": CLOSE },
      base: { "?": SETTINGS },
    })

    strictEqual(findLabel(store, "?"), "Close")
  })

  void test("given [the second key of a shortcut] should [return the shortcut]", () => {
    const store = buildStore({ active: {}, base: { "?,F1": SETTINGS } })

    strictEqual(findLabel(store, "F1"), "Settings")
  })
})

void describe("features/keyboard/utils/store :: toActiveShortcuts :: edge", () => {
  void test("given [a key no layer binds] should [return undefined]", () => {
    const store = buildStore({ active: { e: EDIT }, base: {} })

    strictEqual(findLabel(store, "z"), undefined)
  })
})

void describe("features/keyboard/utils/store :: buildKeyboardStore, isClaimed, claim :: valid", () => {
  void test("given [a new event] should [not be claimed]", () => {
    strictEqual(buildKeyboardStore().isClaimed(new Event("pointerdown")), false)
  })

  void test("given [a claimed event] should [be claimed]", () => {
    const store = buildKeyboardStore()
    const event = new Event("pointerdown")

    store.claim(event)

    strictEqual(store.isClaimed(event), true)
  })

  void test("given [one event claimed] should [leave another event unclaimed]", () => {
    const store = buildKeyboardStore()

    store.claim(new Event("pointerdown"))

    strictEqual(store.isClaimed(new Event("focus")), false)
  })
})
