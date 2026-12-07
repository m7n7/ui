import { deepStrictEqual, strictEqual } from "node:assert"
import { describe, test } from "node:test"

import { reduceCamera, toInitialCamera } from "./iso-camera.reducer.js"
import type { IsoCameraState } from "./iso-camera.reducer.js"
import { toGridBox } from "../../utils/grid.js"

const GRID_BOX = toGridBox([])
const HOME = { x: 0, y: 0, zoom: 1, angle: 0 }

const AT_HOME: IsoCameraState = {
  camera: HOME,
  ease: undefined,
  dragStart: undefined,
}

void describe("features/isometric/hooks/iso-camera/iso-camera.reducer :: toInitialCamera :: valid", () => {
  void test("given [no camera] should [start home]", () => {
    deepStrictEqual(toInitialCamera(GRID_BOX), AT_HOME)
  })

  void test("given [part of a camera] should [keep home's other fields]", () => {
    deepStrictEqual(
      toInitialCamera(GRID_BOX, { defaultCamera: { zoom: 2 } }).camera,
      { x: 0, y: 0, zoom: 2, angle: 0 }
    )
  })
})

void describe("features/isometric/hooks/iso-camera/iso-camera.reducer :: toInitialCamera :: edge", () => {
  void test("given [a camera outside the grid box] should [clamp it]", () => {
    deepStrictEqual(
      toInitialCamera(GRID_BOX, { defaultCamera: { x: 9 } }).camera,
      { x: 2, y: 0, zoom: 1, angle: 0 }
    )
  })
})

void describe("features/isometric/hooks/iso-camera/iso-camera.reducer :: reduceCamera :: valid", () => {
  void test("given [turnBy twice in one drag] should [measure each from the drag's start]", () => {
    const dragging = reduceCamera(AT_HOME, { type: "startDrag" })
    const first = reduceCamera(dragging, { type: "turnBy", degrees: 20 })
    const second = reduceCamera(first, { type: "turnBy", degrees: 30 })

    strictEqual(second.camera.angle, 30)
  })

  void test("given [a stepped turnBy] should [reach the nearest step from the start]", () => {
    const dragging = reduceCamera(AT_HOME, { type: "startDrag" })
    const turned = reduceCamera(dragging, {
      type: "turnBy",
      degrees: 8,
      step: 15,
    })

    strictEqual(turned.camera.angle, 15)
  })

  void test("given [panBy twice in one drag] should [measure each from the drag's start]", () => {
    const dragging = reduceCamera(AT_HOME, { type: "startDrag" })
    const once = reduceCamera(dragging, {
      type: "panBy",
      dx: 16,
      dy: 0,
      gridBox: GRID_BOX,
    })
    const twice = reduceCamera(once, {
      type: "panBy",
      dx: 16,
      dy: 0,
      gridBox: GRID_BOX,
    })

    deepStrictEqual(twice.camera, once.camera)
  })

  void test("given [zoomBy one step] should [zoom onto the next multiple of the step]", () => {
    strictEqual(
      reduceCamera(AT_HOME, { type: "zoomBy", steps: 1, step: 0.2 }).camera
        .zoom,
      1.2
    )
  })

  void test("given [easeTo part of a camera] should [ease to the camera with those fields]", () => {
    const easing = reduceCamera(AT_HOME, {
      type: "easeTo",
      to: { x: 1 },
      duration: 200,
      gridBox: GRID_BOX,
    })

    deepStrictEqual(easing.camera, HOME)
    deepStrictEqual(easing.ease, {
      from: HOME,
      to: { x: 1, y: 0, zoom: 1, angle: 0 },
      duration: 200,
      startedAt: undefined,
    })
  })

  void test("given [ticks through an ease] should [start it on the first tick, and end it]", () => {
    const easing = reduceCamera(AT_HOME, {
      type: "easeTo",
      to: { x: 2 },
      duration: 200,
      gridBox: GRID_BOX,
    })
    const first = reduceCamera(easing, { type: "tick", now: 1000 })
    const middle = reduceCamera(first, { type: "tick", now: 1100 })
    const last = reduceCamera(middle, { type: "tick", now: 1200 })

    deepStrictEqual(first.camera, HOME)
    strictEqual(first.ease?.startedAt, 1000)
    strictEqual(middle.camera.x, 1.75)
    deepStrictEqual(last, {
      camera: { x: 2, y: 0, zoom: 1, angle: 0 },
      ease: undefined,
      dragStart: undefined,
    })
  })

  void test("given [snap after a turn near a step] should [ease onto the step, and end the drag]", () => {
    const dragging = reduceCamera(AT_HOME, { type: "startDrag" })
    const turned = reduceCamera(dragging, { type: "turnBy", degrees: 43 })
    const snapped = reduceCamera(turned, {
      type: "snap",
      angleStep: 15,
      isSnapped: true,
      gridBox: GRID_BOX,
    })

    strictEqual(snapped.dragStart, undefined)
    strictEqual(snapped.ease?.to.angle, 45)
  })

  void test("given [snap off a cell's center, snapped] should [ease onto the center]", () => {
    const snapped = reduceCamera(
      { ...AT_HOME, camera: { ...HOME, x: 0.4, y: -0.6 } },
      { type: "snap", angleStep: 15, isSnapped: true, gridBox: GRID_BOX }
    )

    deepStrictEqual(snapped.ease?.to, { x: 0, y: -1, zoom: 1, angle: 0 })
  })
})

void describe("features/isometric/hooks/iso-camera/iso-camera.reducer :: reduceCamera :: edge", () => {
  void test("given [a tick with no ease] should [return the same state]", () => {
    strictEqual(reduceCamera(AT_HOME, { type: "tick", now: 1000 }), AT_HOME)
  })

  void test("given [a gesture during an ease] should [stop the ease]", () => {
    const easing = reduceCamera(AT_HOME, {
      type: "easeTo",
      to: { x: 2 },
      duration: 200,
      gridBox: GRID_BOX,
    })

    strictEqual(
      reduceCamera(easing, { type: "zoomBy", steps: 1, step: 0.2 }).ease,
      undefined
    )
  })

  void test("given [easeTo outside the grid box] should [ease to the clamped camera]", () => {
    strictEqual(
      reduceCamera(AT_HOME, {
        type: "easeTo",
        to: { x: 9 },
        duration: 200,
        gridBox: GRID_BOX,
      }).ease?.to.x,
      2
    )
  })

  void test("given [easeTo the camera it has] should [start no ease]", () => {
    strictEqual(
      reduceCamera(AT_HOME, {
        type: "easeTo",
        to: { x: 0 },
        duration: 200,
        gridBox: GRID_BOX,
      }).ease,
      undefined
    )
  })

  void test("given [snap with nothing to snap] should [only end the drag]", () => {
    const dragging = reduceCamera(AT_HOME, { type: "startDrag" })

    deepStrictEqual(
      reduceCamera(dragging, {
        type: "snap",
        angleStep: 15,
        isSnapped: true,
        gridBox: GRID_BOX,
      }),
      AT_HOME
    )
  })

  void test("given [zoomBy past the max] should [stop at 2]", () => {
    strictEqual(
      reduceCamera(
        { ...AT_HOME, camera: { ...HOME, zoom: 2 } },
        { type: "zoomBy", steps: 1, step: 0.2 }
      ).camera.zoom,
      2
    )
  })
})
