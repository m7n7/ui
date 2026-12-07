import { useCallback, useMemo, useReducer } from "react"

import {
  LONG_EASE,
  reduceCamera,
  toInitialCamera,
} from "./iso-camera.reducer.js"
import { useAnimationFrame } from "../../../../hooks/animation-frame/animation-frame.js"
import { useDeepMemo } from "../../../../hooks/deep-memo/deep-memo.js"
import { ISO_SCENE_SETTINGS } from "../../settings.js"
import type { IsoCamera, IsoCell } from "../../types.js"
import { toHomeCamera } from "../../utils/camera.js"
import { toGridBox } from "../../utils/grid.js"

/** How long an ease runs when its caller names no duration, in milliseconds */
const SHORT_EASE = 150

/**
 * The camera, and whether it moves. The camera is at rest while `isEasing`
 * and `isDragging` are both `false`: save or report it then, once per drag or
 * ease, not on each frame
 */
type IsoCameraView = {
  camera: IsoCamera
  /** Whether the camera eases, eg. home */
  isEasing: boolean
  /** Whether a drag moves the camera */
  isDragging: boolean
}

/** The moves of the camera. A move at once stops an ease */
type IsoCameraActions = {
  /** Start a drag: each move of it measures from the camera as it is now */
  startDrag: () => void
  /** Turn from the drag's start. With `isStepped`, onto the angle step */
  turnBy: (degrees: number, props?: { isStepped?: boolean }) => void
  /** Move across the plane from the drag's start, by pixels of the screen */
  panBy: (dx: number, dy: number) => void
  /** Zoom by zoom steps, onto a multiple of the step. Positive zooms in */
  zoomBy: (steps: number) => void
  /**
   * End a drag: ease the angle onto a step within 5 degrees of it and, with
   * snap on, the camera onto the center of its cell. It eases over 150
   * milliseconds, or 250 across cells
   */
  snap: () => void
  /**
   * Ease the fields of a camera, eg. `{ zoom: 2 }`, keeping the rest, over
   * `duration` milliseconds, 150 by default. It keeps the camera inside the
   * grid box, its zoom from 0.5 to 2, and does not snap
   */
  easeTo: (to: Partial<IsoCamera>, props?: { duration?: number }) => void
  /**
   * Ease the camera home, over 250 milliseconds: the center of the grid box,
   * at zoom 1 and angle 0
   */
  goHome: () => void
}

type UseIsoCameraProps = {
  /**
   * The camera at first: any of its fields, eg. from a saved session. Home
   * fills in the rest
   *
   * @default home
   */
  defaultCamera?: Partial<IsoCamera>
  /**
   * Whether the camera snaps to the center of a cell, after a drag and at
   * home. A home between two cells goes to the cell nearer the origin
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
  /**
   * The moves of the camera. Pass them to `IsoScene`, or call them, eg. from a
   * button
   */
  cameraActions: IsoCameraActions,
]

type UseIsoCameraFn = (
  /**
   * The cells of the scene's blocks. The camera stays inside the smallest
   * rectangle that contains them all, and `goHome` moves it to its center
   */
  blocks: readonly IsoCell[],
  /** How the camera starts, snaps and steps */
  props?: UseIsoCameraProps
) => UseIsoCameraResult

/**
 * Hold the camera of a scene, and move it: at once, or eased. It keeps the
 * camera inside the grid box, its zoom from 0.5 to 2.
 *
 * The grid box is the smallest rectangle that contains every cell of the
 * blocks. The camera does not follow a new block: only `goHome` moves it to the
 * new center of the grid box.
 *
 * A reducer holds the camera and its ease, and each frame of an ease is an
 * action, so every move builds on the camera before it.
 *
 * @example
 * const [camera, cameraActions] = useIsoCamera(blocks)
 *
 * <IsoScene camera={camera} cameraActions={cameraActions} planes={planes} blocks={blocks} />
 * <Button onClick={cameraActions.goHome}>Home</Button>
 *
 * @see {@link IsoScene} for the drawing the camera looks at
 */
const useIsoCamera: UseIsoCameraFn = (blocks, props = {}) => {
  const {
    defaultCamera,
    isSnapped = ISO_SCENE_SETTINGS.isCameraSnapped,
    zoomStep = ISO_SCENE_SETTINGS.zoomStep,
    angleStep = ISO_SCENE_SETTINGS.angleStep,
  } = props
  // Deep, so a new but equal list of blocks keeps the actions' identity
  const gridBox = useDeepMemo(() => toGridBox(blocks), [blocks])

  const [state, dispatch] = useReducer(reduceCamera, undefined, () =>
    toInitialCamera(gridBox, { defaultCamera, isSnapped })
  )

  const tick = useCallback((now: number) => {
    dispatch({ type: "tick", now })
  }, [])
  useAnimationFrame(tick, { isActive: state.ease !== undefined })

  const actions = useMemo<IsoCameraActions>(() => {
    const easeTo: IsoCameraActions["easeTo"] = (
      to,
      { duration = SHORT_EASE } = {}
    ) => {
      dispatch({ type: "easeTo", to, duration, gridBox })
    }

    return {
      startDrag: () => {
        dispatch({ type: "startDrag" })
      },
      turnBy: (degrees, { isStepped = false } = {}) => {
        dispatch({
          type: "turnBy",
          degrees,
          step: isStepped ? angleStep : undefined,
        })
      },
      panBy: (dx, dy) => {
        dispatch({ type: "panBy", dx, dy, gridBox })
      },
      zoomBy: steps => {
        dispatch({ type: "zoomBy", steps, step: zoomStep })
      },
      snap: () => {
        dispatch({ type: "snap", angleStep, isSnapped, gridBox })
      },
      easeTo,
      goHome: () => {
        easeTo(toHomeCamera(gridBox, { isSnapped }), { duration: LONG_EASE })
      },
    }
  }, [gridBox, isSnapped, zoomStep, angleStep])

  const view = useMemo<IsoCameraView>(
    () => ({
      camera: state.camera,
      isEasing: state.ease !== undefined,
      isDragging: state.dragStart !== undefined,
    }),
    [state]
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
