/* eslint-disable jsx-a11y/no-noninteractive-tabindex, react/forbid-dom-props --
   The scene takes the wheel, a drag and the focus, as an application does. Its
   keys for screen readers come after the MVP, see SPEC.md. A marker's color is
   any CSS color, known only at render */

import { useId, useState } from "react"
import type { FC } from "react"

import css from "./iso-scene.module.css"
import { useElementSize } from "../../../../hooks/element-size/element-size.js"
import { useMergedRef } from "../../../../hooks/merged-ref/merged-ref.js"
import { cn } from "../../../../utils/cn.js"
import type { CssVariableStyle } from "../../../../utils/css-variable-style.js"
import { isOnStep } from "../../../../utils/step.js"
import type {
  IsoCameraActions,
  IsoCameraView,
} from "../../hooks/iso-camera/iso-camera.js"
import { useIsoGestures } from "../../hooks/iso-gestures.js"
import { ISO_SCENE_SETTINGS } from "../../settings.js"
import type { IsoSceneSettings } from "../../settings.js"
import type { IsoBlock, IsoCell, IsoMode, IsoPlane } from "../../types.js"
import { CRISP_ANGLE_STEP } from "../../utils/camera.js"
import { findMarkers } from "../../utils/markers.js"
import { toProjection } from "../../utils/project.js"
import type { Projection } from "../../utils/project.js"
import { IsoGrid } from "../iso-grid/iso-grid.js"
import type { MarkedCell } from "../iso-grid/iso-grid.js"

/** How far a marker reaches above and below the plane, in blocks */
const MARKER_REACH = 3

/**
 * The settings the scene reads. The planes' colors come in `planes`, and the
 * camera's settings go to `useIsoCamera`, which moves the camera the scene
 * gets
 */
type IsoSceneProps = Partial<
  Omit<
    IsoSceneSettings,
    "planes" | "isCameraSnapped" | "zoomStep" | "angleStep"
  >
> & {
  "planes": IsoPlane[]
  "blocks": IsoBlock[]
  /** The camera to show, and whether it moves: the first half of `useIsoCamera` */
  "camera": IsoCameraView
  /** The camera's moves, which the gestures call: the second half of `useIsoCamera` */
  "cameraActions": IsoCameraActions
  /**
   * What the pointer does: in `normal` a click selects a block, in `edit` it
   * asks the app to create or delete one
   *
   * @default "normal"
   */
  "mode"?: IsoMode
  /** The block drawn in `selectionColor` */
  "selectedBlockId"?: string
  /** A click on a block in normal mode, or on an empty cell or `Esc` with `undefined` */
  "onSelect"?: (blockId: string | undefined) => void
  /** A click on an empty cell of the grid, in edit mode */
  "onCellClick"?: (cell: { planeId: string; x: number; y: number }) => void
  /** A click on a block, in edit mode */
  "onBlockDelete"?: (blockId: string) => void
  /** A middle click on a block, in either mode */
  "onCenter"?: (blockId: string) => void
  /**
   * The block under the pointer, and `undefined` when the pointer leaves it,
   * eg. for a key that deletes the block under the pointer
   */
  "onBlockHover"?: (blockId: string | undefined) => void
  /** The name of the scene, for screen readers */
  "aria-label"?: string
  /** Classes on the root element, eg. a utility like `stack-2` */
  "className"?: string
}

/** What the pointer is over */
type Hover =
  | ({ kind: "cell"; planeId: string } & IsoCell)
  | { kind: "block"; id: string }
  | undefined

type MarkerProps = {
  point: { u: number; v: number }
  color: string
  projection: Projection
}

/** A vertical line through a point of the plane, faded to its ends */
const Marker: FC<MarkerProps> = ({ point, color, projection }) => {
  const gradientId = useId()
  const top = projection.toScreen({ ...point, z: MARKER_REACH })
  const bottom = projection.toScreen({ ...point, z: -MARKER_REACH })
  const style: CssVariableStyle = {
    "--asd14-iso-marker-color": color,
  }

  return (
    <g className={css["marker"]} style={style}>
      <linearGradient
        id={gradientId}
        gradientUnits="userSpaceOnUse"
        x1={top.left}
        y1={top.top}
        x2={bottom.left}
        y2={bottom.top}>
        <stop offset="0" stopOpacity={0} />
        <stop offset="0.5" stopOpacity={1} />
        <stop offset="1" stopOpacity={0} />
      </linearGradient>
      <line
        x1={top.left}
        y1={top.top}
        x2={bottom.left}
        y2={bottom.top}
        stroke={`url(#${gradientId})`}
      />
    </g>
  )
}

/**
 * The drawing of planes of blocks in 2:1 pixel isometric, seen through a
 * camera. In normal mode a click selects a block. In edit mode a click on an
 * empty cell asks the app to create a block, and a click on a block to
 * delete it.
 *
 * Shift and the wheel zoom, a drag turns the scene and a middle-button drag
 * moves the camera. The scene binds no keys: `IsoWorkspace` binds them, and
 * an app that draws a scene alone binds its own.
 *
 * @example
 * const [camera, setCamera] = useState(() => toIsoCamera(blocks))
 * const [view, cameraActions] = useIsoCamera(blocks, { camera, onChange: setCamera })
 *
 * <IsoScene
 *   camera={view}
 *   cameraActions={cameraActions}
 *   planes={[{ id: "domain", gridColor: "var(--asd14-dark3)" }]}
 *   blocks={blocks}
 *   mode="edit"
 *   onCellClick={({ planeId, x, y }) =>
 *     setBlocks([...blocks, { id: crypto.randomUUID(), planeId, x, y }])
 *   }
 * />
 */
const IsoScene: FC<IsoSceneProps> = ({
  planes,
  blocks,
  "camera": { camera, isEasing, isDragging },
  cameraActions,
  mode = "normal",
  selectedBlockId,
  onSelect,
  onCellClick,
  onBlockDelete,
  onCenter,
  onBlockHover,
  "aria-label": ariaLabel,
  className,
  ...settings
}) => {
  const allSettings = { ...ISO_SCENE_SETTINGS, ...settings }
  const { selectionColor } = allSettings

  // What the pointer is over: one cell or one block at a time
  const [hover, setHover] = useState<Hover>()
  const hoveredBlockId = hover?.kind === "block" ? hover.id : undefined

  // The scene owns the hover. A change of the block under it goes to
  // `onBlockHover`, once per change
  const updateHover = (next: Hover) => {
    const nextBlockId = next?.kind === "block" ? next.id : undefined

    setHover(next)
    if (nextBlockId !== hoveredBlockId) {
      onBlockHover?.(nextBlockId)
    }
  }

  const [size, sizeRef] = useElementSize()
  const [isZooming, gesturesRef] = useIsoGestures(cameraActions)
  const rootRef = useMergedRef(sizeRef, gesturesRef)

  const isMoving = isDragging || isZooming || isEasing
  const isCrisp = !isMoving && isOnStep(camera.angle, CRISP_ANGLE_STEP)
  const projection = toProjection(camera, { isCrisp })

  const markers = findMarkers(allSettings, planes, camera)
  // The markers' cells, filled on the first plane
  const markedCells: MarkedCell[] = markers.map(({ point, color }) => ({
    x: Math.round(point.u),
    y: Math.round(point.v),
    color,
  }))

  // The camera on a whole pixel, so a crisp drawing stays crisp
  const width = Math.round(size.width)
  const height = Math.round(size.height)
  const left = Math.floor(width / 2)
  const top = Math.floor(height / 2)

  return (
    <div
      ref={rootRef}
      className={cn(
        css["base"],
        isDragging && css["is-dragging"],
        isCrisp && css["is-crisp"],
        className
      )}
      tabIndex={0}
      role="application"
      aria-label={ariaLabel}>
      {width === 0 ? undefined : (
        <svg
          className={css["svg"]}
          viewBox={`${-left} ${-top} ${width} ${height}`}
          aria-hidden="true">
          {planes.map((plane, index) => (
            <IsoGrid
              key={plane.id}
              plane={plane}
              blocks={blocks.filter(block => block.planeId === plane.id)}
              projection={projection}
              mode={mode}
              selectedBlockId={selectedBlockId}
              selectionColor={selectionColor}
              markedCells={index === 0 ? markedCells : []}
              hoveredCell={
                !isMoving &&
                hover?.kind === "cell" &&
                hover.planeId === plane.id
                  ? hover
                  : undefined
              }
              hoveredBlockId={isMoving ? undefined : hoveredBlockId}
              onCellHover={cell => {
                updateHover(
                  cell === undefined
                    ? undefined
                    : { kind: "cell", planeId: plane.id, ...cell }
                )
              }}
              onBlockHover={id => {
                updateHover(
                  id === undefined ? undefined : { kind: "block", id }
                )
              }}
              onCellClick={cell => {
                if (mode === "edit") {
                  onCellClick?.({ ...cell, planeId: plane.id })
                } else {
                  onSelect?.(undefined)
                }
              }}
              onBlockMiddleClick={id => {
                onCenter?.(id)
              }}
              onBlockClick={id => {
                if (mode === "normal") {
                  onSelect?.(id)
                } else {
                  // The block under the pointer is red already: a click
                  // deletes it, as `x` does
                  onBlockDelete?.(id)
                  updateHover(undefined)
                }
              }}
            />
          ))}
          {markers.map(marker => (
            <Marker
              key={`${marker.point.u}:${marker.point.v}:${marker.color}`}
              point={marker.point}
              color={marker.color}
              projection={projection}
            />
          ))}
        </svg>
      )}
    </div>
  )
}

IsoScene.displayName = "ASD14IsoScene"

export { IsoScene }
export type { IsoSceneProps }
