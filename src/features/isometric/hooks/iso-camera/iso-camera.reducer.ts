import { definedWins } from "@asd14/m/any-value"
import { mergeDeepBy } from "@asd14/m/object"

import { clamp, normalizeAngle, toNearestStep } from "../../../../utils/step.js"
import { ISO_SCENE_SETTINGS } from "../../settings.js"
import type { IsoCamera, IsoCell } from "../../types.js"
import {
  ZOOM_MAX,
  ZOOM_MIN,
  clampCamera,
  toHomeCamera,
} from "../../utils/camera.js"
import { toGridBox } from "../../utils/grid.js"

/**
 * Each way an app, or a wheel notch, changes the camera. An action that keeps
 * the camera inside the grid box carries the scene's blocks, which the reducer
 * cannot see
 */
type IsoCameraPublicAction =
  /** Centers the camera on a point of the plane, inside the grid box */
  | { type: "setCenter"; x: number; y: number; blocks: readonly IsoCell[] }
  /** Sets the zoom, from 0.5 to 2 */
  | { type: "setZoom"; zoom: number }
  /** Sets the angle, in degrees */
  | { type: "setAngle"; angle: number }
  /**
   * Moves the camera home: the center of the grid box, at zoom 1 and angle 0.
   * With `isSnapped`, a center between two cells goes to the cell nearer the
   * origin
   */
  | { type: "goHome"; blocks: readonly IsoCell[]; isSnapped: boolean }
  /** Zooms onto a multiple of `step`, `steps` of it from the nearest one */
  | { type: "zoomBy"; steps: number; step: number }

/**
 * Build the camera a scene starts with: home, then the fields of `camera` laid
 * over it, inside the grid box.
 *
 * @example
 * toIsoCamera([], { camera: { zoom: 2 } })
 * // => { x: 0, y: 0, zoom: 2, angle: 0 }
 */
const toIsoCamera = (
  blocks: readonly IsoCell[],
  {
    camera = {},
    isSnapped = ISO_SCENE_SETTINGS.isCameraSnapped,
  }: {
    /** Any of the camera's fields, eg. from a saved session */
    camera?: Partial<IsoCamera>
    /**
     * Whether home snaps to the center of a cell
     *
     * @default true
     */
    isSnapped?: boolean
  } = {}
): IsoCamera => {
  const gridBox = toGridBox(blocks)

  return clampCamera(
    mergeDeepBy(definedWins, toHomeCamera(gridBox, { isSnapped }), camera),
    gridBox
  )
}

/**
 * Apply one action to a camera, and return the new camera. The scene eases
 * from the camera it shows to the new one.
 *
 * @example
 * reduceIsoCamera(camera, { type: "zoomBy", steps: 1, step: 0.2 }).zoom
 * // => 1.2, from zoom 1
 *
 * @see {@link reduceIsoWorkspace} to change a workspace's camera, with `{ type: "camera", action }`
 */
const reduceIsoCamera = (
  camera: IsoCamera,
  action: IsoCameraPublicAction
): IsoCamera => {
  switch (action.type) {
    case "setCenter": {
      return clampCamera(
        { ...camera, x: action.x, y: action.y },
        toGridBox(action.blocks)
      )
    }
    case "setZoom": {
      return {
        ...camera,
        zoom: clamp(action.zoom, { min: ZOOM_MIN, max: ZOOM_MAX }),
      }
    }
    case "setAngle": {
      return { ...camera, angle: normalizeAngle(action.angle) }
    }
    case "goHome": {
      return toHomeCamera(toGridBox(action.blocks), {
        isSnapped: action.isSnapped,
      })
    }
    case "zoomBy": {
      const zoom =
        toNearestStep(camera.zoom, action.step) + action.steps * action.step

      return {
        ...camera,
        zoom: clamp(zoom, { min: ZOOM_MIN, max: ZOOM_MAX }),
      }
    }
  }
}

export { reduceIsoCamera, toIsoCamera }
export type { IsoCameraPublicAction }
