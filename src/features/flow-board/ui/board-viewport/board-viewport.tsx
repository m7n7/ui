/* eslint-disable jsx-a11y/no-noninteractive-tabindex,
   jsx-a11y/no-noninteractive-element-interactions, react/forbid-dom-props --
   The board takes the focus, a drag and the keys, as an application does. The camera
   is known only at render */

import { useContext, useEffect, useEffectEvent, useRef, useState } from "react"
import type {
  FC,
  FocusEvent,
  KeyboardEvent,
  MouseEvent,
  PointerEvent,
  ReactNode,
  Ref,
  RefObject,
} from "react"

import css from "./board-viewport.module.css"
import { useDragGesture } from "../../../../hooks/drag-gesture/drag-gesture.js"
import { useElementSize } from "../../../../hooks/element-size/element-size.js"
import { useMergedRef } from "../../../../hooks/merged-ref/merged-ref.js"
import { useWheelGesture } from "../../../../hooks/wheel-gesture/wheel-gesture.js"
import { canWheelScroll } from "../../../../utils/can-wheel-scroll.js"
import { CELL, toCellSize } from "../../../../utils/cell-size.js"
import { cn } from "../../../../utils/cn.js"
import type { CssVariableStyle } from "../../../../utils/css-variable-style.js"
import { isInScroller } from "../../../../utils/is-in-scroller.js"
import { toWheelDelta } from "../../../../utils/wheel-delta.js"
import {
  BoardRegistryContext,
  RegisteredPartsContext,
  getContextValue,
} from "../../context.js"
import { useFlowBoard } from "../../hooks/flow-board.js"
import type { CellArea } from "../../types.js"
import {
  findBounds,
  toCellAreas,
  toFreeViewport,
  toRevealedCamera,
  toVisibleArea,
} from "../../utils/camera.js"
import { toBoardPoint, toCells } from "../../utils/cells.js"

const PARENT = { name: "FlowBoard", parent: "FlowBoardProvider" }

/** A pan that runs, in pixels of the screen */
type Pan = { x: number; y: number }

const NO_PAN: Pan = { x: 0, y: 0 }

/**
 * The pixels of the wheel in one step of the zoom. A browser reports a pinch on a
 * trackpad as Ctrl and a wheel of a few pixels, and a mouse sends about 100 a notch
 */
const MOUSE_NOTCH = 100
const PINCH_NOTCH = 20

const isZoom = (event: WheelEvent): boolean => event.ctrlKey || event.metaKey
const isPinch = (event: WheelEvent): boolean =>
  isZoom(event) && Math.abs(event.deltaY) < MOUSE_NOTCH / 2

type BoardViewportProps = {
  /** What the board draws on its cells: the edges, the nodes and the note */
  children: ReactNode
  /** Names the board for screen readers */
  label: string
  /** The element that takes the focus and the keys */
  ref: Ref<HTMLDivElement>
  /** The element whose corner is the first cell of the board */
  canvasRef: RefObject<HTMLDivElement | null>
  /** Whether the user draws an edge */
  isConnecting: boolean
  onClick: (event: MouseEvent) => void
  onKeyDown: (event: KeyboardEvent<HTMLElement>) => void
  onPointerMove: ((event: PointerEvent) => void) | undefined
}

/**
 * The part of a board that shows. A drag of the empty board and the wheel move it, Ctrl
 * and the wheel zoom at the pointer, and the focus moves it to a node out of view.
 *
 * A pan that runs stays here, so the nodes and the edges do not render again on each
 * move. The state gets one `moveCamera` when it ends, on a whole cell.
 */
const BoardViewport: FC<BoardViewportProps> = ({
  children,
  label,
  ref,
  canvasRef,
  isConnecting,
  onClick,
  onKeyDown,
  onPointerMove,
}) => {
  const { state, dispatch } = useFlowBoard()
  const registry = getContextValue(useContext(BoardRegistryContext), PARENT)
  const { sizes, viewport, toolbarRows } = getContextValue(
    useContext(RegisteredPartsContext),
    PARENT
  )
  const { nodes, camera, drawer } = state
  const free = toFreeViewport(viewport, {
    isDrawerOpen: drawer.isOpen,
    toolbarRows,
  })
  const [pan, setPan] = useState(NO_PAN)
  const elementRef = useRef<HTMLDivElement>(null)

  /* === SIZE === */

  // In cells at 100%, because a zoom does not change the size of the viewport
  const [{ width, height }, sizeRef] = useElementSize()
  const columns = Math.floor(width / CELL.width)
  const rows = Math.floor(height / CELL.height)
  useEffect(() => {
    registry.setViewport({ columns, rows })
  }, [registry, columns, rows])

  /* === PAN === */

  const endPan = ({ x, y }: Pan) => {
    const { current: canvas } = canvasRef
    if (canvas === null) return

    const delta = toCells({ x: -x, y: -y }, toCellSize(canvas))
    setPan(NO_PAN)
    if (delta.x !== 0 || delta.y !== 0) dispatch({ type: "moveCamera", delta })
  }

  const [isDragging, dragRef] = useDragGesture({
    shouldHandle: ({ target }) =>
      target instanceof Element &&
      target.closest("[data-mtnt-flow-node]") === null,
    // A wheel that still pans gives its distance to the camera first
    onStart: () => {
      endPan(pan)
    },
    onMove: ({ dx, dy }) => {
      setPan({ x: dx, y: dy })
    },
    onEnd: ({ dx, dy }) => {
      endPan({ x: dx, y: dy })
    },
  })

  /** Check if the wheel moves towards a node out of view */
  const hasMore = (event: WheelEvent): boolean => {
    const { deltaX, deltaY } = toWheelDelta(event)
    const bounds = findBounds(toCellAreas(nodes, sizes))
    if (bounds === undefined) return false

    const visible = toVisibleArea(camera, viewport)

    return (
      (deltaX < 0 && bounds.x < visible.x) ||
      (deltaY < 0 && bounds.y < visible.y) ||
      (deltaX > 0 && bounds.x + bounds.columns > visible.x + visible.columns) ||
      (deltaY > 0 && bounds.y + bounds.rows > visible.y + visible.rows)
    )
  }

  const [isWheeling, wheelRef] = useWheelGesture({
    // On a page that scrolls, the wheel leaves the board after the last node. Else a
    // reader who scrolls down the page would stay on the board
    shouldHandle: event => {
      const { current: element } = elementRef
      if (element === null || isDragging || isZoom(event)) return false

      return (
        !canWheelScroll(event, element) &&
        (!isInScroller(element) || hasMore(event))
      )
    },
    onWheel: (delta, event) => {
      // `delta` is in pixels, and the event may count in lines
      const pixels = delta / (event.deltaY === 0 ? event.deltaX : event.deltaY)
      if (!Number.isFinite(pixels)) return

      const { deltaX, deltaY } = toWheelDelta(event)

      setPan(({ x, y }) => ({
        x: x - deltaX * pixels,
        y: y - deltaY * pixels,
      }))
    },
    onEnd: () => {
      if (!isDragging) endPan(pan)
    },
  })

  /* === ZOOM === */

  const zoomAt = (direction: 1 | -1, { clientX, clientY }: WheelEvent) => {
    const { current: canvas } = canvasRef
    if (canvas === null) return

    endPan(pan)
    dispatch({
      type: "zoomCamera",
      steps: -direction,
      at: toBoardPoint({ x: clientX, y: clientY }, canvas),
    })
  }
  const [, zoomRef] = useWheelGesture({
    shouldHandle: event => !isDragging && isZoom(event) && !isPinch(event),
    notch: MOUSE_NOTCH,
    onNotch: zoomAt,
  })
  const [, pinchRef] = useWheelGesture({
    shouldHandle: event => !isDragging && isPinch(event),
    notch: PINCH_NOTCH,
    onNotch: zoomAt,
  })

  /* === REVEAL === */

  const reveal = (area: CellArea) => {
    const next = toRevealedCamera(
      camera,
      {
        x: area.x - 1,
        y: area.y - 1,
        columns: area.columns + 2,
        rows: area.rows + 2,
      },
      free
    )
    if (next !== camera) dispatch({ type: "setCamera", camera: next })
  }

  const handleFocus = ({ target, currentTarget }: FocusEvent<HTMLElement>) => {
    // A press focuses what already shows under the pointer
    if (target === currentTarget || !target.matches(":focus-visible")) return

    const { current: canvas } = canvasRef
    if (canvas === null) return

    const rect = target.getBoundingClientRect()
    const cell = toCellSize(canvas)
    const start = toBoardPoint({ x: rect.left, y: rect.top }, canvas)
    reveal({
      x: Math.floor(start.x),
      y: Math.floor(start.y),
      columns: Math.ceil(rect.width / cell.width),
      rows: Math.ceil(rect.height / cell.height),
    })
  }

  // The drawer covers the right side of the board, so the node it edits moves out
  // from under it
  const editedNode = drawer.isOpen
    ? nodes.find(({ id }) => id === drawer.nodeId)
    : undefined
  const revealEditedNode = useEffectEvent(() => {
    if (editedNode === undefined) return

    const [area] = toCellAreas([editedNode], sizes)
    if (area !== undefined) reveal(area)
  })
  useEffect(() => {
    revealEditedNode()
  }, [editedNode?.id])

  /* === DRAW === */

  // CSS turns the cells of the camera into pixels, at the size `data-mtnt-zoom` sets
  const cameraStyle: CssVariableStyle = {
    "--mtnt-flow-camera-x": camera.x,
    "--mtnt-flow-camera-y": camera.y,
    "--mtnt-flow-pan-x": `${Math.round(pan.x)}px`,
    "--mtnt-flow-pan-y": `${Math.round(pan.y)}px`,
  }

  return (
    <div
      ref={useMergedRef<HTMLDivElement>(
        ref,
        elementRef,
        sizeRef,
        dragRef,
        wheelRef,
        zoomRef,
        pinchRef
      )}
      className={cn(
        css["base"],
        isConnecting && css["is-connecting"],
        (isDragging || isWheeling) && css["is-panning"]
      )}
      role="application"
      aria-label={label}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onClick={onClick}
      onPointerMove={onPointerMove}
      onFocus={handleFocus}>
      <div
        className={css["camera"]}
        data-mtnt-zoom={camera.zoom * 100}
        style={cameraStyle}>
        <div className={css["dots"]} />
        <div ref={canvasRef} className={css["canvas"]}>
          {children}
        </div>
      </div>
    </div>
  )
}

BoardViewport.displayName = "MTNTFlowBoardViewport"

export { BoardViewport }
