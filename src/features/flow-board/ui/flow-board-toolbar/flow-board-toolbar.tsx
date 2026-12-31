/* eslint-disable react/forbid-dom-props -- The size of the board is known only at
   render */

import { Children, useContext, useEffect } from "react"
import type { FC, ReactNode } from "react"

import css from "./flow-board-toolbar.module.css"
import {
  ArrowSwitchIcon,
  DashIcon,
  EyeClosedIcon,
  PlusIcon,
  ScreenFullIcon,
} from "../../../../components/icon/index.js"
import {
  Toolbar,
  ToolbarButton,
  ToolbarSeparator,
} from "../../../../components/toolbar/toolbar.js"
import type { ToolbarSize } from "../../../../components/toolbar/toolbar.js"
import type { CssVariableStyle } from "../../../../utils/css-variable-style.js"
import {
  BoardRegistryContext,
  RegisteredPartsContext,
  getContextValue,
} from "../../context.js"
import { useFlowBoardCamera } from "../../hooks/flow-board-camera.js"
import { useFlowBoard } from "../../hooks/flow-board.js"
import { MAX_ZOOM, MIN_ZOOM, toFreeViewport } from "../../utils/camera.js"

const PARENT = { name: "FlowBoardToolbar", parent: "FlowBoardProvider" }

/** The height of the toolbar in rows, by the size of its buttons */
const ROWS: Readonly<Record<ToolbarSize, number>> = { sm: 1, md: 2, lg: 3 }

type FlowBoardToolbarProps = {
  /** The `ToolbarButton`s of the app. They come before the buttons of the board */
  children?: ReactNode
  /**
   * The height of the buttons, as Toolbar's sizes
   *
   * @default "md"
   */
  size?: ToolbarSize
}

/**
 * The buttons of a board, over the middle of its bottom: the app's own, one to mute the
 * nodes unrelated to the selection, one to turn each port to the node it joins,
 * and the zoom. A click on the zoom takes it back to 100%, and the last button shows every
 * node.
 *
 * While the board has the focus, the keys `-`, `+` and `0` zoom as the buttons do. While
 * the pointer is over the board, Ctrl+0 zooms back to 100%.
 *
 * @throws {Error} Outside a `FlowBoardProvider`
 *
 * @example
 * <FlowBoard aria-label="Tokyo fix">
 *   <FlowBoardToolbar>
 *     <ToolbarButton aria-label="Reset the board" onClick={resetBoard}>
 *       <ResetIcon />
 *     </ToolbarButton>
 *   </FlowBoardToolbar>
 * </FlowBoard>
 *
 * @see {@link useFlowBoardCamera} to draw other controls for the zoom
 */
const FlowBoardToolbar: FC<FlowBoardToolbarProps> = ({
  children,
  size = "md",
}) => {
  const { state, dispatch } = useFlowBoard()
  const { isSelectionIsolated, hasAutoSides, drawer } = state
  const { setToolbarRows } = getContextValue(
    useContext(BoardRegistryContext),
    PARENT
  )
  const { viewport } = getContextValue(
    useContext(RegisteredPartsContext),
    PARENT
  )
  const [{ zoom }, { zoomBy, setZoom, fitToScreen }] = useFlowBoardCamera()

  // With a free row above it and one under it
  const rows = ROWS[size] + 2
  useEffect(() => {
    setToolbarRows(rows)

    return () => {
      setToolbarRows(0)
    }
  }, [setToolbarRows, rows])

  // The first render has not measured the board yet
  if (viewport.columns === 0) return undefined

  const free = toFreeViewport(viewport, {
    isDrawerOpen: drawer.isOpen,
    toolbarRows: rows,
  })
  const style: CssVariableStyle = {
    "--mtnt-flow-free-columns": free.columns,
    "--mtnt-flow-toolbar-row": viewport.rows - rows + 1,
  }

  return (
    <div className={css["base"]} style={style}>
      <div className={css["shadow"]}>
        <Toolbar aria-label="Board" size={size}>
          {children}
          {Children.count(children) === 0 ? undefined : <ToolbarSeparator />}
          <ToolbarButton
            aria-label="Mute the unrelated nodes"
            isPressed={isSelectionIsolated}
            onClick={() => {
              dispatch({
                type: "setSelectionIsolated",
                isIsolated: !isSelectionIsolated,
              })
            }}>
            <EyeClosedIcon />
          </ToolbarButton>
          <ToolbarButton
            aria-label="Turn the ports to the nodes they join"
            isPressed={hasAutoSides}
            onClick={() => {
              dispatch({ type: "setAutoSides", hasAutoSides: !hasAutoSides })
            }}>
            <ArrowSwitchIcon />
          </ToolbarButton>
          <ToolbarSeparator />
          <ToolbarButton
            aria-label="Zoom out"
            shortcut="-"
            disabled={zoom === MIN_ZOOM}
            onClick={() => {
              zoomBy(-1)
            }}>
            <DashIcon />
          </ToolbarButton>
          <ToolbarButton
            className={css["zoom"] ?? ""}
            aria-label="Zoom to 100%"
            shortcut="Ctrl+0"
            onClick={() => {
              setZoom(1)
            }}>
            {`${zoom * 100}%`}
          </ToolbarButton>
          <ToolbarButton
            aria-label="Zoom in"
            shortcut="+"
            disabled={zoom === MAX_ZOOM}
            onClick={() => {
              zoomBy(1)
            }}>
            <PlusIcon />
          </ToolbarButton>
          <ToolbarButton
            aria-label="Fit to screen"
            shortcut="0"
            onClick={fitToScreen}>
            <ScreenFullIcon />
          </ToolbarButton>
        </Toolbar>
      </div>
    </div>
  )
}

FlowBoardToolbar.displayName = "MTNTFlowBoardToolbar"

export { FlowBoardToolbar }
export type { FlowBoardToolbarProps }
