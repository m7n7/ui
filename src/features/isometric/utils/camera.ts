import { clampToBounds, toBoundsCenter } from "../../../utils/bounds.js"
import type { Bounds } from "../../../utils/bounds.js"
import { clamp, lerp, lerpAngle, normalizeAngle } from "../../../utils/step.js"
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

/**
 * Find the camera a share of the way from one camera to another. The angle
 * turns the short way.
 *
 * @example
 * toCameraBetween(
 *   { x: 0, y: 0, zoom: 1, angle: 350 },
 *   { x: 2, y: 0, zoom: 2, angle: 10 },
 *   0.5
 * )
 * // => { x: 1, y: 0, zoom: 1.5, angle: 0 }
 */
const toCameraBetween = (
  from: IsoCamera,
  to: IsoCamera,
  progress: number
): IsoCamera => ({
  x: lerp(from.x, to.x, progress),
  y: lerp(from.y, to.y, progress),
  zoom: lerp(from.zoom, to.zoom, progress),
  angle: lerpAngle(from.angle, to.angle, progress),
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
  toCameraBetween,
  toHomeCamera,
}
