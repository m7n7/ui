import { deepStrictEqual } from "node:assert"
import { describe, test } from "node:test"

import {
  mergePlaneSettings,
  toPlaneOverrides,
  toScenePlanes,
} from "./planes.js"
import type { IsoPlane } from "../types.js"

const PLANES: IsoPlane[] = [
  { id: "domain", gridColor: "dark3", blockColor: "dark-aqua" },
  { id: "infra", gridColor: "dark2" },
]

void describe("src/features/isometric/utils/planes :: mergePlaneSettings :: valid", () => {
  void test("given [no settings] should [give each plane its own colors]", () => {
    deepStrictEqual(mergePlaneSettings(PLANES, []), [
      {
        id: "domain",
        gridColor: "dark3",
        blockColor: "dark-aqua",
        isBlockColorSameAsGrid: false,
      },
      {
        id: "infra",
        gridColor: "dark2",
        blockColor: "dark2",
        isBlockColorSameAsGrid: true,
      },
    ])
  })

  void test("given [a setting for one field] should [change that field only]", () => {
    deepStrictEqual(
      mergePlaneSettings(PLANES, [{ id: "domain", gridColor: "light3" }])[0],
      {
        id: "domain",
        gridColor: "light3",
        blockColor: "dark-aqua",
        isBlockColorSameAsGrid: false,
      }
    )
  })
})

void describe("src/features/isometric/utils/planes :: toScenePlanes :: valid", () => {
  void test("given [blocks the same as the grid] should [leave out blockColor]", () => {
    deepStrictEqual(
      toScenePlanes(PLANES, [
        { id: "domain", isBlockColorSameAsGrid: true },
      ])[0],
      { id: "domain", gridColor: "dark3", blockColor: undefined }
    )
  })
})

void describe("src/features/isometric/utils/planes :: toPlaneOverrides :: valid", () => {
  void test("given [the merged colors, unchanged] should [keep nothing]", () => {
    deepStrictEqual(
      toPlaneOverrides(PLANES, mergePlaneSettings(PLANES, [])),
      []
    )
  })

  void test("given [one changed field] should [keep that field only]", () => {
    const colors = mergePlaneSettings(PLANES, []).map(entry =>
      entry.id === "domain" ? { ...entry, gridColor: "light3" } : entry
    )

    deepStrictEqual(toPlaneOverrides(PLANES, colors), [
      { id: "domain", gridColor: "light3" },
    ])
  })

  void test("given [the blocks set to the grid's color] should [keep the switch only]", () => {
    const colors = mergePlaneSettings(PLANES, []).map(entry =>
      entry.id === "domain" ? { ...entry, isBlockColorSameAsGrid: true } : entry
    )

    deepStrictEqual(toPlaneOverrides(PLANES, colors), [
      { id: "domain", isBlockColorSameAsGrid: true },
    ])
  })
})

void describe("src/features/isometric/utils/planes :: toPlaneOverrides :: edge", () => {
  void test("given [a field set back to the plane's own] should [drop the entry]", () => {
    const changed = toPlaneOverrides(
      PLANES,
      mergePlaneSettings(PLANES, [{ id: "domain", gridColor: "light3" }]).map(
        entry =>
          entry.id === "domain" ? { ...entry, gridColor: "dark3" } : entry
      )
    )

    deepStrictEqual(changed, [])
  })
})
