import { clampToBounds, toBoundsCenter } from "../../../utils/bounds.js"
import type { Bounds } from "../../../utils/bounds.js"
import { clamp, normalizeAngle, toAngleDelta } from "../../../utils/step.js"
import type { IsoCamera } from "../types.js"

const ZOOM_MIN = 0.5
const ZOOM_MAX = 2
/** The angle step the scene draws crisp on. Off it, the rounded corners would bend the lines */
const CRISP_ANGLE_STEP = 45

/**
 * Keep a camera in its ranges: inside the grid box, its zoom from 0.5 to 2,
 * its angle from 0 to 360 degrees.
 *
 * @example
 * clampCamera({ x: 9, y: 0, zoom: 5, angle: -45 }, toGridBox([]))
 * // => { x: 2, y: 0, zoom: 2, angle: 315 }
 */
const clampCamera = (camera: IsoCamera, gridBox: Bounds): IsoCamera => {
  const inside = clampToBounds(camera, gridBox)

  return {
    ...inside,
    zoom: clamp(camera.zoom, { min: ZOOM_MIN, max: ZOOM_MAX }),
    angle: normalizeAngle(camera.angle),
  }
}

/** How far one camera sits from another, field by field. The angle turns the short way */
type IsoCameraOffset = IsoCamera

/**
 * Check whether two cameras are on the same point, at the same zoom and angle.
 *
 * @example
 * isSameCamera({ x: 0, y: 0, zoom: 1, angle: 0 }, { x: 0, y: 0, zoom: 1, angle: 0 })
 * // => true
 */
const isSameCamera = (a: IsoCamera, b: IsoCamera): boolean =>
  a.x === b.x && a.y === b.y && a.zoom === b.zoom && a.angle === b.angle

/**
 * Find how far a camera sits from another: the offset to add to `to` to reach
 * `from`. The angle turns the short way.
 *
 * @example
 * toCameraOffset(
 *   { x: 2, y: 0, zoom: 1, angle: 10 },
 *   { x: 0, y: 0, zoom: 1, angle: 350 }
 * )
 * // => { x: 2, y: 0, zoom: 0, angle: 20 }
 */
const toCameraOffset = (from: IsoCamera, to: IsoCamera): IsoCameraOffset => ({
  x: from.x - to.x,
  y: from.y - to.y,
  zoom: from.zoom - to.zoom,
  angle: toAngleDelta(to.angle, from.angle),
})

/**
 * Move a camera by a share of an offset.
 *
 * @example
 * toOffsetCamera(
 *   { x: 0, y: 0, zoom: 1, angle: 350 },
 *   { x: 2, y: 0, zoom: 0, angle: 20 },
 *   0.5
 * )
 * // => { x: 1, y: 0, zoom: 1, angle: 0 }
 */
const toOffsetCamera = (
  camera: IsoCamera,
  offset: IsoCameraOffset,
  share: number
): IsoCamera => ({
  x: camera.x + offset.x * share,
  y: camera.y + offset.y * share,
  zoom: camera.zoom + offset.zoom * share,
  angle: normalizeAngle(camera.angle + offset.angle * share),
})

/**
 * Find the home of a scene: the camera on the center of the grid box, at zoom
 * 1 and angle 0. With `isSnapped`, a center between two cells goes to the cell
 * nearer the origin.
 *
 * @example
 * toHomeCamera(toGridBox([{ x: 3, y: 0 }]), { isSnapped: true })
 * // => { x: 1, y: 0, zoom: 1, angle: 0 }, the center is 1.5
 */
const toHomeCamera = (
  gridBox: Bounds,
  { isSnapped = false }: { isSnapped?: boolean } = {}
): IsoCamera => {
  const { x, y } = toBoundsCenter(gridBox)

  return {
    x: isSnapped ? Math.trunc(x) : x,
    y: isSnapped ? Math.trunc(y) : y,
    zoom: 1,
    angle: 0,
  }
}

export {
  CRISP_ANGLE_STEP,
  ZOOM_MAX,
  ZOOM_MIN,
  clampCamera,
  isSameCamera,
  toCameraOffset,
  toHomeCamera,
  toOffsetCamera,
}
export type { IsoCameraOffset }
