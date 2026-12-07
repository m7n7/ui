import { deepStrictEqual } from "node:assert"
import { describe, test } from "node:test"

import { clampCamera, toCameraBetween, toHomeCamera } from "./camera.js"
import { toGridBox } from "./grid.js"

const EMPTY_GRID_BOX = toGridBox([])

void describe("features/isometric/utils/camera :: clampCamera :: valid", () => {
  void test("given [a camera out of every range] should [bring it into each]", () => {
    deepStrictEqual(
      clampCamera({ x: 9, y: 0, zoom: 5, angle: -45 }, EMPTY_GRID_BOX),
      { x: 2, y: 0, zoom: 2, angle: 315 }
    )
  })

  void test("given [a camera in every range] should [keep it]", () => {
    deepStrictEqual(
      clampCamera({ x: 1, y: -1, zoom: 1.2, angle: 90 }, EMPTY_GRID_BOX),
      { x: 1, y: -1, zoom: 1.2, angle: 90 }
    )
  })
})

void describe("features/isometric/utils/camera :: clampCamera :: edge", () => {
  void test("given [a zoom under the min] should [return the min]", () => {
    deepStrictEqual(
      clampCamera({ x: 0, y: 0, zoom: 0.1, angle: 0 }, EMPTY_GRID_BOX).zoom,
      0.5
    )
  })
})

void describe("features/isometric/utils/camera :: toCameraBetween :: valid", () => {
  void test("given [half of the way] should [find the camera there, turning the short way]", () => {
    deepStrictEqual(
      toCameraBetween(
        { x: 0, y: 0, zoom: 1, angle: 350 },
        { x: 2, y: 0, zoom: 2, angle: 10 },
        0.5
      ),
      { x: 1, y: 0, zoom: 1.5, angle: 0 }
    )
  })
})

void describe("features/isometric/utils/camera :: toHomeCamera :: valid", () => {
  void test("given [an empty plane] should [center on the origin]", () => {
    deepStrictEqual(toHomeCamera(EMPTY_GRID_BOX), {
      x: 0,
      y: 0,
      zoom: 1,
      angle: 0,
    })
  })

  void test("given [a center between cells, snapped] should [take the cell nearer the origin]", () => {
    deepStrictEqual(
      toHomeCamera(toGridBox([{ x: 3, y: 0 }]), { isSnapped: true }),
      { x: 1, y: 0, zoom: 1, angle: 0 }
    )
  })
})

void describe("features/isometric/utils/camera :: toHomeCamera :: edge", () => {
  void test("given [a center between cells, not snapped] should [keep the center]", () => {
    deepStrictEqual(toHomeCamera(toGridBox([{ x: 3, y: 0 }])), {
      x: 1.5,
      y: 0,
      zoom: 1,
      angle: 0,
    })
  })
})
