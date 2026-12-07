/* eslint-disable react/forbid-dom-props --
   The plane's colors are any CSS color, known only at render */

import type { FC } from "react"

import css from "./iso-grid.module.css"
import { useDeepMemo } from "../../../../hooks/deep-memo/deep-memo.js"
import { cn } from "../../../../utils/cn.js"
import type { CssVariableStyle } from "../../../../utils/css-variable-style.js"
import type { IsoCell, IsoMode, IsoPlane } from "../../types.js"
import { findGridCells, findGridLines } from "../../utils/grid.js"
import type { GridLine } from "../../utils/grid.js"
import {
  findBlockFaces,
  formatCellPoints,
  formatPoints,
  formatWireframe,
} from "../../utils/project.js"
import type { Projection } from "../../utils/project.js"

/** A cell a marker stands on, filled faintly in the marker's color */
type MarkedCell = IsoCell & { color: string }

type IsoGridProps = {
  plane: IsoPlane
  /** The blocks of this plane */
  blocks: (IsoCell & { id: string })[]
  projection: Projection
  mode: IsoMode
  selectedBlockId: string | undefined
  /** The color of the selected block */
  selectionColor: string
  markedCells: MarkedCell[]
  /** The empty cell under the pointer */
  hoveredCell: IsoCell | undefined
  /** The block under the pointer */
  hoveredBlockId: string | undefined
  onCellHover: (cell: IsoCell | undefined) => void
  onBlockHover: (id: string | undefined) => void
  onCellClick: (cell: IsoCell) => void
  onBlockClick: (id: string) => void
  /** A middle click on a block */
  onBlockMiddleClick: (id: string) => void
}

/**
 * Turn the lines of a grid into one SVG path per opacity, so a line draws
 * once and the browser draws few elements.
 */
const toLinePaths = (
  lines: readonly GridLine[],
  projection: Projection
): { opacity: number; d: string }[] => {
  const paths = new Map<number, string>()

  for (const { from, to, opacity } of lines) {
    const start = projection.toScreen({ ...from, z: 0 })
    const end = projection.toScreen({ ...to, z: 0 })
    const key = Math.round(opacity * 100) / 100
    paths.set(
      key,
      `${paths.get(key) ?? ""}M${start.left},${start.top}L${end.left},${end.top}`
    )
  }

  return [...paths].map(([opacity, d]) => ({ opacity, d }))
}

type IsoBlockProps = {
  cell: IsoCell
  projection: Projection
  /** The block's own color, in place of the plane's, eg. the selection's */
  color: string | undefined
  className: string | undefined
  onPointerEnter: () => void
  onPointerLeave: () => void
  onClick: () => void
  onMiddleClick: () => void
}

/** A block: the sides that face the viewer, then its top */
const IsoBlock: FC<IsoBlockProps> = ({
  cell,
  projection,
  color,
  className,
  onPointerEnter,
  onPointerLeave,
  onClick,
  onMiddleClick,
}) => {
  const style: CssVariableStyle | undefined =
    color === undefined ? undefined : { "--asd14-iso-block-color": color }

  return (
    <g
      className={cn(css["block"], className)}
      style={style}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onClick={onClick}
      onAuxClick={event => {
        // `auxclick` fires for every button but the main one
        if (event.button === 1) onMiddleClick()
      }}>
      {findBlockFaces(cell, projection).map(face => (
        <polygon
          key={face.side}
          className={css[face.side]}
          points={formatPoints(face.points)}
        />
      ))}
    </g>
  )
}

/**
 * One plane: the lines of its grid, the marked cells, a cell for the pointer
 * under each empty square, then its blocks and the wireframe, back to front.
 */
const IsoGrid: FC<IsoGridProps> = ({
  plane,
  blocks,
  projection,
  mode,
  selectedBlockId,
  selectionColor,
  markedCells,
  hoveredCell,
  hoveredBlockId,
  onCellHover,
  onBlockHover,
  onCellClick,
  onBlockClick,
  onBlockMiddleClick,
}) => {
  const cells = useDeepMemo(() => findGridCells(blocks), [blocks])
  const lines = useDeepMemo(() => findGridLines(cells, blocks), [cells, blocks])
  const isEdit = mode === "edit"

  // A click fills the hovered cell, and its wireframe goes with it
  const isHoveredEmpty =
    isEdit &&
    hoveredCell !== undefined &&
    !blocks.some(
      block => block.x === hoveredCell.x && block.y === hoveredCell.y
    )
  const solids = [
    ...blocks.map(block => ({ ...block, isWireframe: false })),
    ...(isHoveredEmpty
      ? [{ ...hoveredCell, id: "hovered", isWireframe: true }]
      : []),
  ].toSorted((a, b) => projection.toDepth(a) - projection.toDepth(b))

  const colors: CssVariableStyle = {
    "--asd14-iso-grid-color": plane.gridColor,
    "--asd14-iso-block-color": plane.blockColor ?? plane.gridColor,
  }

  return (
    <g className={cn(isEdit && css["is-edit"])} style={colors}>
      {toLinePaths(lines, projection).map(({ opacity, d }) => (
        <path key={opacity} className={css["line"]} d={d} opacity={opacity} />
      ))}
      {markedCells.map(cell => (
        <polygon
          key={`${cell.x}:${cell.y}:${cell.color}`}
          className={css["marked"]}
          style={{ fill: cell.color }}
          points={formatCellPoints(cell, projection)}
        />
      ))}
      {cells.map(cell => (
        <polygon
          key={`${cell.x}:${cell.y}`}
          className={css["cell"]}
          points={formatCellPoints(cell, projection)}
          onPointerEnter={() => {
            onCellHover(cell)
          }}
          onPointerLeave={() => {
            onCellHover(undefined)
          }}
          onClick={() => {
            onCellClick(cell)
          }}
        />
      ))}
      {solids.map(solid =>
        solid.isWireframe ? (
          <path
            key={solid.id}
            className={css["wireframe"]}
            d={formatWireframe(solid, projection)}
          />
        ) : (
          <IsoBlock
            key={solid.id}
            cell={solid}
            projection={projection}
            // The red of the block a click deletes wins over the selection's
            // color: an inline color would beat the class
            color={
              !(isEdit && solid.id === hoveredBlockId) &&
              solid.id === selectedBlockId
                ? selectionColor
                : undefined
            }
            className={
              isEdit && solid.id === hoveredBlockId
                ? css["is-doomed"]
                : undefined
            }
            onPointerEnter={() => {
              onBlockHover(solid.id)
            }}
            onPointerLeave={() => {
              onBlockHover(undefined)
            }}
            onClick={() => {
              onBlockClick(solid.id)
            }}
            onMiddleClick={() => {
              onBlockMiddleClick(solid.id)
            }}
          />
        )
      )}
    </g>
  )
}

IsoGrid.displayName = "ASD14IsoGrid"

export { IsoGrid }
export type { IsoGridProps, MarkedCell }
