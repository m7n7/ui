import { definedWins, mergeDeepBy } from "@asd14/m"

import type { Bounds } from "../../../../utils/bounds.js"
import { toEasedProgress } from "../../../../utils/ease.js"
import {
  clamp,
  findSnapTarget,
  normalizeAngle,
  toNearestStep,
} from "../../../../utils/step.js"
import type { IsoCamera } from "../../types.js"
import {
  ZOOM_MAX,
  ZOOM_MIN,
  clampCamera,
  toCameraBetween,
  toHomeCamera,
} from "../../utils/camera.js"
import { toProjection } from "../../utils/project.js"

/** A turn that ends this close to an angle step snaps to it, in degrees */
const ANGLE_PULL = 5
/** How long a snap eases, in milliseconds: onto a step, or across to a cell's center */
const SNAP_EASE = 150
const LONG_EASE = 250

/** A move from one camera to another, over time */
type IsoCameraEase = {
  from: IsoCamera
  to: IsoCamera
  /** Milliseconds */
  duration: number
  /** The time of the ease's first frame. `undefined` until that frame */
  startedAt: number | undefined
}

/** The camera, and the move it is in */
type IsoCameraState = {
  camera: IsoCamera
  /** The ease the camera follows, frame by frame */
  ease: IsoCameraEase | undefined
  /** The camera when the drag started. A drag measures each move from it */
  dragStart: IsoCamera | undefined
}

/**
 * Each way the camera moves: at once, during a drag or a wheel notch, or eased.
 * An action that clamps carries the grid box, which the reducer cannot see
 */
type IsoCameraAction =
  /** Stops an ease, and keeps the camera the drag measures from */
  | { type: "startDrag" }
  /** Turns from the drag's start. With `step`, onto the nearest multiple of it */
  | { type: "turnBy"; degrees: number; step?: number }
  /** Moves across the plane from the drag's start, by pixels of the screen */
  | { type: "panBy"; dx: number; dy: number; gridBox: Bounds }
  /** Zooms onto a multiple of `step`, `steps` of it from the nearest one */
  | { type: "zoomBy"; steps: number; step: number }
  /**
   * Ends a drag. Eases the angle onto a step within 5 degrees of it and, with
   * `isSnapped`, the camera onto the center of its cell
   */
  | { type: "snap"; angleStep: number; isSnapped: boolean; gridBox: Bounds }
  /** Eases the fields of `to`, from the camera as it is */
  | {
      type: "easeTo"
      to: Partial<IsoCamera>
      duration: number
      gridBox: Bounds
    }
  /** One frame of an ease. The first frame starts it */
  | { type: "tick"; now: number }

/**
 * Build the state a camera starts with: home, then the fields of
 * `defaultCamera` laid over it, inside the grid box.
 *
 * @example
 * toInitialCamera(toGridBox([]), { defaultCamera: { zoom: 2 } }).camera
 * // => { x: 0, y: 0, zoom: 2, angle: 0 }
 */
const toInitialCamera = (
  gridBox: Bounds,
  {
    defaultCamera = {},
    isSnapped = false,
  }: { defaultCamera?: Partial<IsoCamera>; isSnapped?: boolean } = {}
): IsoCameraState => ({
  camera: clampCamera(
    mergeDeepBy(
      definedWins,
      toHomeCamera(gridBox, { isSnapped }),
      defaultCamera
    ),
    gridBox
  ),
  ease: undefined,
  dragStart: undefined,
})

const isSameCamera = (a: IsoCamera, b: IsoCamera): boolean =>
  a.x === b.x && a.y === b.y && a.zoom === b.zoom && a.angle === b.angle

/** Start an ease to `to`, or none when the camera is there */
const startEase = (
  state: IsoCameraState,
  to: IsoCamera,
  duration: number
): IsoCameraState => ({
  ...state,
  ease: isSameCamera(state.camera, to)
    ? undefined
    : { from: state.camera, to, duration, startedAt: undefined },
})

/**
 * Apply one action to a camera, and return the new state. A move at once
 * stops the ease.
 *
 * @example
 * reduceCamera(state, { type: "zoomBy", steps: 1, step: 0.2 }).camera.zoom
 * // => 1.2, from zoom 1
 */
const reduceCamera = (
  state: IsoCameraState,
  action: IsoCameraAction
): IsoCameraState => {
  switch (action.type) {
    case "startDrag": {
      return { ...state, ease: undefined, dragStart: state.camera }
    }
    case "turnBy": {
      const start = state.dragStart ?? state.camera
      const free = start.angle + action.degrees
      const angle =
        action.step === undefined ? free : toNearestStep(free, action.step)

      return {
        ...state,
        ease: undefined,
        camera: { ...state.camera, angle: normalizeAngle(angle) },
      }
    }
    case "panBy": {
      const start = state.dragStart ?? state.camera
      const { u, v } = toProjection(start).toPlaneDelta(action.dx, action.dy)

      return {
        ...state,
        ease: undefined,
        camera: clampCamera(
          { ...state.camera, x: start.x - u, y: start.y - v },
          action.gridBox
        ),
      }
    }
    case "zoomBy": {
      const zoom =
        toNearestStep(state.camera.zoom, action.step) +
        action.steps * action.step

      return {
        ...state,
        ease: undefined,
        camera: {
          ...state.camera,
          zoom: clamp(zoom, { min: ZOOM_MIN, max: ZOOM_MAX }),
        },
      }
    }
    case "snap": {
      const { camera } = state
      const angle =
        findSnapTarget(camera.angle, {
          step: action.angleStep,
          pull: ANGLE_PULL,
        }) ?? camera.angle
      const target = clampCamera(
        {
          ...camera,
          angle,
          x: action.isSnapped ? Math.round(camera.x) : camera.x,
          y: action.isSnapped ? Math.round(camera.y) : camera.y,
        },
        action.gridBox
      )
      const isAcrossCells = target.x !== camera.x || target.y !== camera.y

      return startEase(
        { ...state, dragStart: undefined },
        target,
        isAcrossCells ? LONG_EASE : SNAP_EASE
      )
    }
    case "easeTo": {
      return startEase(
        state,
        clampCamera({ ...state.camera, ...action.to }, action.gridBox),
        action.duration
      )
    }
    case "tick": {
      const { ease } = state
      if (ease === undefined) return state

      const startedAt = ease.startedAt ?? action.now
      const progress = toEasedProgress(
        { startedAt, duration: ease.duration },
        action.now
      )

      return progress >= 1
        ? { ...state, camera: ease.to, ease: undefined }
        : {
            ...state,
            camera: toCameraBetween(ease.from, ease.to, progress),
            ease: { ...ease, startedAt },
          }
    }
  }
}

export { LONG_EASE, reduceCamera, toInitialCamera }
export type { IsoCameraAction, IsoCameraEase, IsoCameraState }
