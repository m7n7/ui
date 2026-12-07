import type { Bounds } from "../../../../utils/bounds.js"
import { toEasedProgress } from "../../../../utils/ease.js"
import {
  findSnapTarget,
  normalizeAngle,
  toNearestStep,
} from "../../../../utils/step.js"
import type { IsoCamera } from "../../types.js"
import {
  clampCamera,
  isSameCamera,
  toCameraOffset,
  toOffsetCamera,
} from "../../utils/camera.js"
import type { IsoCameraOffset } from "../../utils/camera.js"
import { toProjection } from "../../utils/project.js"

/** A turn that ends this close to an angle step snaps to it, in degrees */
const ANGLE_PULL = 5
/** How long a snap eases, in milliseconds: onto a step */
const SNAP_EASE = 150
/** How long a move across cells eases, in milliseconds, eg. home */
const LONG_EASE = 250

/** The clock of an ease: how much of the offset the camera has left behind */
type IsoCameraEase = {
  /** Milliseconds */
  duration: number
  /** The time of the ease's first frame. `undefined` until that frame */
  startedAt: number | undefined
  /** How far the ease is, eased, from 0 to 1 */
  progress: number
}

/** What a drag adds to the camera, from where the pointer went down */
type IsoCameraDrag = {
  /** Degrees of the turn */
  degrees: number
  /** The angle step the turn moves by, or `undefined` for any angle */
  step: number | undefined
  /** Pixels of the screen the pan moves right */
  dx: number
  /** Pixels of the screen the pan moves down */
  dy: number
}

/**
 * What the user is in the middle of, as a delta over the committed camera:
 * the camera the scene shows is the committed one, plus the offset, plus the
 * drag
 */
type IsoCameraMotion = {
  /**
   * How far the shown camera sits from the committed one, before the drag.
   * An ease shrinks it to nothing
   */
  offset: IsoCameraOffset | undefined
  /** The ease that shrinks the offset. Without it, the offset holds still */
  ease: IsoCameraEase | undefined
  drag: IsoCameraDrag | undefined
}

/** Each move of the motion: a drag, the end of a drag, an ease, or its frame */
type IsoCameraMotionAction =
  /** Holds the offset where the ease left it, and starts a drag */
  | { type: "startDrag" }
  /** Turns from the drag's start. With `step`, onto the nearest multiple of it */
  | { type: "turnBy"; degrees: number; step?: number }
  /** Moves across the plane from the drag's start, by pixels of the screen */
  | { type: "panBy"; dx: number; dy: number }
  /**
   * Ends a drag: eases from the camera the drag shows to `camera`, the
   * committed one. Over 150 milliseconds, or 250 when the snap crosses cells
   */
  | {
      type: "snap"
      camera: IsoCamera
      gridBox: Bounds
      angleStep: number
      isSnapped: boolean
    }
  /**
   * Eases from `from`, the camera the scene showed, to `to`, the new
   * committed one. A running ease keeps its duration, and starts again
   */
  | { type: "easeFrom"; from: IsoCamera; to: IsoCamera }
  /** One frame of an ease. The first frame starts it */
  | { type: "tick"; now: number }

const IDLE_MOTION: IsoCameraMotion = {
  offset: undefined,
  ease: undefined,
  drag: undefined,
}

const NO_DRAG: IsoCameraDrag = { degrees: 0, step: undefined, dx: 0, dy: 0 }

/** The share of the offset an ease has left, or all of it without one */
const toOffsetShare = (ease: IsoCameraEase | undefined): number =>
  ease === undefined ? 1 : 1 - ease.progress

const scaleOffset = (
  offset: IsoCameraOffset,
  share: number
): IsoCameraOffset => ({
  x: offset.x * share,
  y: offset.y * share,
  zoom: offset.zoom * share,
  angle: offset.angle * share,
})

/**
 * Find the camera the scene shows without the drag: the committed camera,
 * plus what the ease left of the offset.
 *
 * @example
 * toEasedCamera(camera, IDLE_MOTION) === camera
 * // => true
 */
const toEasedCamera = (
  camera: IsoCamera,
  { offset, ease }: IsoCameraMotion
): IsoCamera =>
  offset === undefined
    ? camera
    : toOffsetCamera(camera, offset, toOffsetShare(ease))

/**
 * Find the camera the scene shows: the committed camera, plus the motion. A
 * drag turns and pans from the eased camera, inside the grid box.
 *
 * @example
 * toRenderedCamera(camera, IDLE_MOTION, gridBox) === camera
 * // => true
 */
const toRenderedCamera = (
  camera: IsoCamera,
  motion: IsoCameraMotion,
  gridBox: Bounds
): IsoCamera => {
  const eased = toEasedCamera(camera, motion)
  const { drag } = motion
  if (drag === undefined) return eased

  const free = eased.angle + drag.degrees
  const angle = drag.step === undefined ? free : toNearestStep(free, drag.step)
  const { u, v } = toProjection(eased).toPlaneDelta(drag.dx, drag.dy)

  return clampCamera(
    { ...eased, x: eased.x - u, y: eased.y - v, angle: normalizeAngle(angle) },
    gridBox
  )
}

/**
 * Find the camera a drag ends on: the angle onto a step within 5 degrees of
 * it and, with `isSnapped`, the camera onto the center of its cell.
 *
 * @example
 * toSnappedCamera({ x: 0.4, y: -0.6, zoom: 1, angle: 43 }, { angleStep: 15, isSnapped: true, gridBox })
 * // => { x: 0, y: -1, zoom: 1, angle: 45 }
 */
const toSnappedCamera = (
  camera: IsoCamera,
  {
    angleStep,
    isSnapped,
    gridBox,
  }: { angleStep: number; isSnapped: boolean; gridBox: Bounds }
): IsoCamera => {
  const angle =
    findSnapTarget(camera.angle, { step: angleStep, pull: ANGLE_PULL }) ??
    camera.angle

  return clampCamera(
    {
      ...camera,
      angle,
      x: isSnapped ? Math.round(camera.x) : camera.x,
      y: isSnapped ? Math.round(camera.y) : camera.y,
    },
    gridBox
  )
}

/** Start an ease from `from` to `to`, or none when the two are the same */
const startEase = (
  motion: IsoCameraMotion,
  { from, to, duration }: { from: IsoCamera; to: IsoCamera; duration: number }
): IsoCameraMotion =>
  isSameCamera(from, to)
    ? { ...motion, offset: undefined, ease: undefined }
    : {
        ...motion,
        offset: toCameraOffset(from, to),
        ease: { duration, startedAt: undefined, progress: 0 },
      }

/**
 * Apply one action to the motion of a camera, and return the new motion.
 *
 * @example
 * reduceIsoCameraMotion(IDLE_MOTION, { type: "startDrag" }).drag
 * // => { degrees: 0, step: undefined, dx: 0, dy: 0 }
 */
const reduceIsoCameraMotion = (
  motion: IsoCameraMotion,
  action: IsoCameraMotionAction
): IsoCameraMotion => {
  switch (action.type) {
    case "startDrag": {
      const { offset, ease } = motion

      return {
        offset:
          offset === undefined
            ? undefined
            : scaleOffset(offset, toOffsetShare(ease)),
        ease: undefined,
        drag: NO_DRAG,
      }
    }
    case "turnBy": {
      return {
        ...motion,
        drag: {
          ...(motion.drag ?? NO_DRAG),
          degrees: action.degrees,
          step: action.step,
        },
      }
    }
    case "panBy": {
      return {
        ...motion,
        drag: { ...(motion.drag ?? NO_DRAG), dx: action.dx, dy: action.dy },
      }
    }
    case "snap": {
      const { camera, gridBox } = action
      const shown = toRenderedCamera(camera, motion, gridBox)
      const target = toSnappedCamera(shown, action)
      const isAcrossCells = target.x !== shown.x || target.y !== shown.y

      return startEase(
        { ...motion, drag: undefined },
        {
          from: shown,
          to: camera,
          duration: isAcrossCells ? LONG_EASE : SNAP_EASE,
        }
      )
    }
    case "easeFrom": {
      return startEase(motion, {
        from: action.from,
        to: action.to,
        duration: motion.ease?.duration ?? LONG_EASE,
      })
    }
    case "tick": {
      const { ease } = motion
      if (ease === undefined) return motion

      const startedAt = ease.startedAt ?? action.now
      const progress = toEasedProgress(
        { startedAt, duration: ease.duration },
        action.now
      )

      return progress >= 1
        ? { ...motion, offset: undefined, ease: undefined }
        : { ...motion, ease: { ...ease, startedAt, progress } }
    }
  }
}

export {
  IDLE_MOTION,
  reduceIsoCameraMotion,
  toEasedCamera,
  toRenderedCamera,
  toSnappedCamera,
}
export type { IsoCameraMotion, IsoCameraMotionAction }
