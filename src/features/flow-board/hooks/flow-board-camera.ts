import { useContext, useMemo } from "react"

import { useFlowBoard } from "./flow-board.js"
import { RegisteredPartsContext, getContextValue } from "../context.js"
import {
  toCellAreas,
  findBounds,
  toFittedCamera,
  toFreeViewport,
  zoomTo,
} from "../utils/camera.js"

type FlowBoardCameraActions = {
  /** Zoom by steps of 25%, in with a positive number. The middle of the board stays */
  zoomBy: (steps: number) => void
  /** Zoom to a level, eg. `1` for 100%. The middle of the board stays */
  setZoom: (zoom: number) => void
  /** Show every node, at 100% at most */
  fitToScreen: () => void
}

type UseFlowBoardCameraResult = readonly [
  /** The zoom, from 0.25 to 2. 1 is 100% */
  camera: { zoom: number },
  actions: FlowBoardCameraActions,
]

/**
 * Read the zoom of the board, and change it, for an app that draws its own controls.
 * An open drawer covers a part of the board, so the middle and the fit are those of the
 * part it leaves free.
 *
 * @throws {Error} Outside a `FlowBoardProvider`
 *
 * @example
 * const [{ zoom }, { zoomBy, fitToScreen }] = useFlowBoardCamera()
 *
 * <Button onClick={fitToScreen}>Fit</Button>
 *
 * @see {@link FlowBoardToolbar} for the controls of the kit
 */
const useFlowBoardCamera = (): UseFlowBoardCameraResult => {
  const { state, dispatch } = useFlowBoard()
  const { sizes, viewport, toolbarRows } = getContextValue(
    useContext(RegisteredPartsContext),
    { name: "useFlowBoardCamera", parent: "FlowBoardProvider" }
  )
  const { nodes, camera, drawer } = state

  const actions = useMemo<FlowBoardCameraActions>(() => {
    const free = toFreeViewport(viewport, {
      isDrawerOpen: drawer.isOpen,
      toolbarRows,
    })
    const middle = {
      x: camera.x + free.columns / camera.zoom / 2,
      y: camera.y + free.rows / camera.zoom / 2,
    }

    return {
      zoomBy: steps => {
        dispatch({ type: "zoomCamera", steps, at: middle })
      },
      setZoom: zoom => {
        dispatch({
          type: "setCamera",
          camera: zoomTo(camera, { zoom, at: middle }),
        })
      },
      fitToScreen: () => {
        const bounds = findBounds(toCellAreas(nodes, sizes))
        if (bounds !== undefined) {
          dispatch({ type: "setCamera", camera: toFittedCamera(bounds, free) })
        }
      },
    }
  }, [nodes, sizes, viewport, toolbarRows, camera, drawer.isOpen, dispatch])

  return [camera, actions] as const
}

export { useFlowBoardCamera }
export type { FlowBoardCameraActions, UseFlowBoardCameraResult }
