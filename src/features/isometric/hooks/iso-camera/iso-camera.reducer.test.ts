import { deepStrictEqual, strictEqual } from "node:assert"
import { describe, test } from "node:test"

import { reduceIsoCamera, toIsoCamera } from "./iso-camera.reducer.js"

const HOME = { x: 0, y: 0, zoom: 1, angle: 0 }

void describe("src/features/isometric/hooks/iso-camera/iso-camera.reducer :: toIsoCamera :: valid", () => {
  void test("given [no camera] should [start home]", () => {
    deepStrictEqual(toIsoCamera([]), HOME)
  })

  void test("given [part of a camera] should [keep home's other fields]", () => {
    deepStrictEqual(toIsoCamera([], { camera: { zoom: 2 } }), {
      x: 0,
      y: 0,
      zoom: 2,
      angle: 0,
    })
  })
})

void describe("src/features/isometric/hooks/iso-camera/iso-camera.reducer :: toIsoCamera :: edge", () => {
  void test("given [a camera outside the grid box] should [clamp it]", () => {
    deepStrictEqual(toIsoCamera([], { camera: { x: 9 } }), {
      x: 2,
      y: 0,
      zoom: 1,
      angle: 0,
    })
  })
})

void describe("src/features/isometric/hooks/iso-camera/iso-camera.reducer :: reduceIsoCamera :: valid", () => {
  void test("given [zoomBy one step] should [zoom onto the next multiple of the step]", () => {
    strictEqual(
      reduceIsoCamera(HOME, { type: "zoomBy", steps: 1, step: 0.2 }).zoom,
      1.2
    )
  })

  void test("given [setCenter] should [move the center, and keep the zoom and the angle]", () => {
    deepStrictEqual(
      reduceIsoCamera(
        { ...HOME, zoom: 2, angle: 90 },
        { type: "setCenter", x: 1, y: 0, blocks: [] }
      ),
      { x: 1, y: 0, zoom: 2, angle: 90 }
    )
  })
})

void describe("src/features/isometric/hooks/iso-camera/iso-camera.reducer :: reduceIsoCamera :: edge", () => {
  void test("given [setCenter outside the grid box] should [clamp it]", () => {
    strictEqual(
      reduceIsoCamera(HOME, { type: "setCenter", x: 9, y: 0, blocks: [] }).x,
      2
    )
  })

  void test("given [zoomBy past the max] should [stop at 2]", () => {
    strictEqual(
      reduceIsoCamera(
        { ...HOME, zoom: 2 },
        { type: "zoomBy", steps: 1, step: 0.2 }
      ).zoom,
      2
    )
  })
})
