import { deepStrictEqual, strictEqual } from "node:assert"
import { describe, test } from "node:test"

import {
  IDLE_MOTION,
  reduceIsoCameraMotion,
  toEasedCamera,
  toRenderedCamera,
  toSnappedCamera,
} from "./iso-camera.motion.js"
import { toGridBox } from "../../utils/grid.js"

const GRID_BOX = toGridBox([])
const HOME = { x: 0, y: 0, zoom: 1, angle: 0 }
const SNAP_SETTINGS = { angleStep: 15, isSnapped: true, gridBox: GRID_BOX }

void describe("src/features/isometric/hooks/iso-camera/iso-camera.motion :: reduceIsoCameraMotion :: valid", () => {
  void test("given [turnBy twice in one drag] should [measure each from the drag's start]", () => {
    const dragging = reduceIsoCameraMotion(IDLE_MOTION, { type: "startDrag" })
    const first = reduceIsoCameraMotion(dragging, {
      type: "turnBy",
      degrees: 20,
    })
    const second = reduceIsoCameraMotion(first, { type: "turnBy", degrees: 30 })

    strictEqual(toRenderedCamera(HOME, second, GRID_BOX).angle, 30)
  })

  void test("given [a stepped turnBy] should [reach the nearest step from the start]", () => {
    const dragging = reduceIsoCameraMotion(IDLE_MOTION, { type: "startDrag" })
    const turned = reduceIsoCameraMotion(dragging, {
      type: "turnBy",
      degrees: 8,
      step: 15,
    })

    strictEqual(toRenderedCamera(HOME, turned, GRID_BOX).angle, 15)
  })

  void test("given [panBy twice in one drag] should [measure each from the drag's start]", () => {
    const dragging = reduceIsoCameraMotion(IDLE_MOTION, { type: "startDrag" })
    const once = reduceIsoCameraMotion(dragging, {
      type: "panBy",
      dx: 16,
      dy: 0,
    })
    const twice = reduceIsoCameraMotion(once, { type: "panBy", dx: 16, dy: 0 })

    deepStrictEqual(
      toRenderedCamera(HOME, twice, GRID_BOX),
      toRenderedCamera(HOME, once, GRID_BOX)
    )
  })

  void test("given [ticks through an ease] should [start it on the first tick, and end it]", () => {
    const target = { ...HOME, x: 2 }
    const easing = reduceIsoCameraMotion(IDLE_MOTION, {
      type: "easeFrom",
      from: HOME,
      to: target,
    })
    const first = reduceIsoCameraMotion(easing, { type: "tick", now: 1000 })
    const middle = reduceIsoCameraMotion(first, { type: "tick", now: 1125 })
    const last = reduceIsoCameraMotion(middle, { type: "tick", now: 1250 })

    deepStrictEqual(toEasedCamera(target, first), HOME)
    strictEqual(first.ease?.startedAt, 1000)
    strictEqual(toEasedCamera(target, middle).x, 1.75)
    deepStrictEqual(last, IDLE_MOTION)
  })

  void test("given [snap after a turn near a step] should [ease onto the step, and end the drag]", () => {
    const dragging = reduceIsoCameraMotion(IDLE_MOTION, { type: "startDrag" })
    const turned = reduceIsoCameraMotion(dragging, {
      type: "turnBy",
      degrees: 43,
    })
    const next = toSnappedCamera(
      toRenderedCamera(HOME, turned, GRID_BOX),
      SNAP_SETTINGS
    )
    const snapped = reduceIsoCameraMotion(turned, {
      type: "snap",
      camera: HOME,
      ...SNAP_SETTINGS,
    })

    strictEqual(snapped.drag, undefined)
    strictEqual(next.angle, 45)
    // The ease starts where the drag left the camera
    strictEqual(toEasedCamera(HOME, snapped).angle, 43)
  })

  void test("given [snap off a cell's center, snapped] should [ease onto the center]", () => {
    deepStrictEqual(
      toSnappedCamera({ ...HOME, x: 0.4, y: -0.6 }, SNAP_SETTINGS),
      { x: 0, y: -1, zoom: 1, angle: 0 }
    )
  })
})

void describe("src/features/isometric/hooks/iso-camera/iso-camera.motion :: reduceIsoCameraMotion :: edge", () => {
  void test("given [a tick with no ease] should [return the same state]", () => {
    strictEqual(
      reduceIsoCameraMotion(IDLE_MOTION, { type: "tick", now: 1000 }),
      IDLE_MOTION
    )
  })

  void test("given [a gesture during an ease] should [stop the ease]", () => {
    const easing = reduceIsoCameraMotion(IDLE_MOTION, {
      type: "easeFrom",
      from: HOME,
      to: { ...HOME, x: 2 },
    })

    strictEqual(
      reduceIsoCameraMotion(easing, { type: "startDrag" }).ease,
      undefined
    )
  })

  void test("given [easeFrom the camera it has] should [start no ease]", () => {
    strictEqual(
      reduceIsoCameraMotion(IDLE_MOTION, {
        type: "easeFrom",
        from: HOME,
        to: HOME,
      }).ease,
      undefined
    )
  })

  void test("given [snap with nothing to snap] should [only end the drag]", () => {
    const dragging = reduceIsoCameraMotion(IDLE_MOTION, { type: "startDrag" })

    deepStrictEqual(
      reduceIsoCameraMotion(dragging, {
        type: "snap",
        camera: HOME,
        ...SNAP_SETTINGS,
      }),
      IDLE_MOTION
    )
  })
})
