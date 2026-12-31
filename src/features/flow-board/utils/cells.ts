import { toCellSize } from "../../../utils/cell-size.js"
import type { CellSize } from "../../../utils/cell-size.js"
import type { CellPosition } from "../types.js"

/**
 * Convert a distance in pixels to whole cells of a size.
 *
 * @example
 * toCells({ x: 20, y: 20 }, { width: 8, height: 16 }) // => { x: 3, y: 1 }
 */
const toCells = ({ x, y }: CellPosition, cell: CellSize): CellPosition => ({
  x: Math.round(x / cell.width),
  y: Math.round(y / cell.height),
})

/**
 * Convert a point of the screen to its place on the board, in cells and parts of one.
 * `canvas` is the element whose corner is the first cell of the board.
 *
 * @example
 * // The canvas starts at the corner of the screen, and its cell is 6 x 12 pixels
 * toBoardPoint({ x: 15, y: 12 }, canvas) // => { x: 2.5, y: 1 }
 */
const toBoardPoint = (
  { x, y }: CellPosition,
  canvas: HTMLElement
): CellPosition => {
  const { left, top } = canvas.getBoundingClientRect()
  const cell = toCellSize(canvas)

  return { x: (x - left) / cell.width, y: (y - top) / cell.height }
}

/**
 * Move a place by a number of cells.
 *
 * @example
 * moveBy({ x: 2, y: 4 }, { x: -5, y: 1 }) // => { x: -3, y: 5 }
 */
const moveBy = (position: CellPosition, delta: CellPosition): CellPosition => ({
  x: position.x + delta.x,
  y: position.y + delta.y,
})

export { moveBy, toBoardPoint, toCells }
