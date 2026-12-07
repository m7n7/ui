import { useCallback, useMemo, useReducer, useState } from "react"

import {
  IDLE_MOTION,
  reduceIsoCameraMotion,
  toEasedCamera,
  toRenderedCamera,
  toSnappedCamera,
} from "./iso-camera.motion.js"
import { reduceIsoCamera } from "./iso-camera.reducer.js"
import { useAnimationFrame } from "../../../../hooks/animation-frame/animation-frame.js"
import { useDeepMemo } from "../../../../hooks/deep-memo/deep-memo.js"
import { ISO_SCENE_SETTINGS } from "../../settings.js"
import type { IsoCamera, IsoCell } from "../../types.js"
import { isSameCamera } from "../../utils/camera.js"
import { toGridBox } from "../../utils/grid.js"

/**
 * The camera the scene shows, and whether it moves. A drag or an ease shows a
 * camera apart from the committed one
 */
type IsoCameraView = {
  camera: IsoCamera
  /** Whether the camera eases, eg. home */
  isEasing: boolean
  /** Whether a drag moves the camera */
  isDragging: boolean
}

/** The moves the scene's gestures make */
type IsoCameraActions = {
  /** Start a drag: each move of it measures from the camera as it is now */
  startDrag: () => void
  /** Turn from the drag's start. With `isStepped`, onto the angle step */
  turnBy: (degrees: number, props?: { isStepped?: boolean }) => void
  /** Move across the plane from the drag's start, by pixels of the screen */
  panBy: (dx: number, dy: number) => void
  /**
   * Zoom by zoom steps, onto a multiple of the step. Positive zooms in. It
   * calls `onChange` at once
   */
  zoomBy: (steps: number) => void
  /**
   * End a drag: snap the angle onto a step within 5 degrees of it and, with
   * snap on, the camera onto the center of its cell. It calls `onChange`
   * once, with the camera the drag ends on
   */
  snap: () => void
}

type UseIsoCameraProps = {
  /**
   * The committed camera. A change of it eases the scene from the camera it
   * shows to the new one
   */
  camera: IsoCamera
  /** Called with the camera after a gesture: a wheel notch, or a drag's end */
  onChange: (camera: IsoCamera) => void
  /**
   * Whether a drag ends with the camera on the center of a cell
   *
   * @default true
   */
  isSnapped?: boolean
  /**
   * The zoom of one notch of the wheel
   *
   * @default 0.2
   */
  zoomStep?: number
  /**
   * The angle a turn with Shift moves by, and snaps to, in degrees
   *
   * @default 15
   */
  angleStep?: number
}

type UseIsoCameraResult = readonly [
  /** The camera, and whether it moves. Pass it to `IsoScene` */
  camera: IsoCameraView,
  /** The moves the gestures make. Pass them to `IsoScene` */
  cameraActions: IsoCameraActions,
]

type UseIsoCameraFn = (
  /**
   * The cells of the scene's blocks. The camera stays inside the smallest
   * rectangle that contains them all, whose center is home
   */
  blocks: readonly IsoCell[],
  /** The committed camera, its `onChange`, and how it snaps and steps */
  props: UseIsoCameraProps
) => UseIsoCameraResult

/**
 * Move the camera of a scene with the gestures, and ease each change of it.
 * The app holds the camera: it passes `camera`, and stores the one
 * `onChange` gets.
 *
 * The camera stays inside the grid box, its zoom from 0.5 to 2. The grid box is
 * the smallest rectangle that contains every cell of the blocks. The camera
 * does not follow a new block: only going home moves it to the new center of
 * the grid box.
 *
 * A drag shows its camera on each frame, and calls `onChange` once, when it
 * ends. A wheel notch calls it at once. A change of `camera`, eg. from
 * `reduceIsoCamera`, eases from the camera the scene shows.
 *
 * @example
 * const [camera, setCamera] = useState(() => toIsoCamera(blocks))
 * const [view, cameraActions] = useIsoCamera(blocks, { camera, onChange: setCamera })
 *
 * <IsoScene camera={view} cameraActions={cameraActions} planes={planes} blocks={blocks} />
 *
 * @see {@link IsoScene} for the drawing the camera looks at
 * @see {@link reduceIsoCamera} to change the camera, eg. home
 */
const useIsoCamera: UseIsoCameraFn = (blocks, props) => {
  const {
    camera,
    onChange,
    isSnapped = ISO_SCENE_SETTINGS.isCameraSnapped,
    zoomStep = ISO_SCENE_SETTINGS.zoomStep,
    angleStep = ISO_SCENE_SETTINGS.angleStep,
  } = props
  // Deep, so a new but equal list of blocks keeps the grid box's identity
  const gridBox = useDeepMemo(() => toGridBox(blocks), [blocks])

  const [motion, dispatch] = useReducer(reduceIsoCameraMotion, IDLE_MOTION)

  // An ease is the animation of a change of `camera`. The camera of the last
  // render only detects the change, and the ease starts from the camera the
  // scene showed
  const [previousCamera, setPreviousCamera] = useState(camera)
  if (!isSameCamera(camera, previousCamera)) {
    setPreviousCamera(camera)
    dispatch({
      type: "easeFrom",
      from: toEasedCamera(previousCamera, motion),
      to: camera,
    })
  }

  const tick = useCallback((now: number) => {
    dispatch({ type: "tick", now })
  }, [])
  useAnimationFrame(tick, { isActive: motion.ease !== undefined })

  const startDrag = useCallback(() => {
    dispatch({ type: "startDrag" })
  }, [])
  const turnBy = useCallback<IsoCameraActions["turnBy"]>(
    (degrees, { isStepped = false } = {}) => {
      dispatch({
        type: "turnBy",
        degrees,
        step: isStepped ? angleStep : undefined,
      })
    },
    [angleStep]
  )
  const panBy = useCallback<IsoCameraActions["panBy"]>((dx, dy) => {
    dispatch({ type: "panBy", dx, dy })
  }, [])
  const zoomBy = useCallback<IsoCameraActions["zoomBy"]>(
    steps => {
      onChange(
        reduceIsoCamera(camera, { type: "zoomBy", steps, step: zoomStep })
      )
    },
    [camera, onChange, zoomStep]
  )
  // The drag ends here, so it commits here: the camera it ends on goes to
  // `onChange`, and the motion eases from the camera the drag shows
  const snap = useCallback(() => {
    const snapSettings = { angleStep, isSnapped, gridBox }
    const next = toSnappedCamera(
      toRenderedCamera(camera, motion, gridBox),
      snapSettings
    )

    dispatch({ type: "snap", camera, ...snapSettings })
    if (!isSameCamera(next, camera)) {
      onChange(next)
    }
  }, [camera, motion, gridBox, angleStep, isSnapped, onChange])

  const actions = useMemo<IsoCameraActions>(
    () => ({ startDrag, turnBy, panBy, zoomBy, snap }),
    [startDrag, turnBy, panBy, zoomBy, snap]
  )

  const view = useMemo<IsoCameraView>(
    () => ({
      camera: toRenderedCamera(camera, motion, gridBox),
      isEasing: motion.ease !== undefined,
      isDragging: motion.drag !== undefined,
    }),
    [camera, motion, gridBox]
  )

  return [view, actions] as const
}

export { useIsoCamera }
export type {
  IsoCameraActions,
  IsoCameraView,
  UseIsoCameraFn,
  UseIsoCameraProps,
  UseIsoCameraResult,
}
