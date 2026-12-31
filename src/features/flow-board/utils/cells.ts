import type { CellPosition } from "../types.js"

/**
 * The pixels of a cell, as `--mtnt-unit-column` and `--mtnt-unit-row` set them.
 * No theme changes them, and SVG paths and drags count in pixels
 */
const CELL = { width: 8, height: 16 } as const

/**
 * Convert a distance in pixels to whole cells.
 *
 * @example
 * toCells({ x: 20, y: 20 }) // => { x: 3, y: 1 }
 */
const toCells = ({ x, y }: CellPosition): CellPosition => ({
  x: Math.round(x / CELL.width),
  y: Math.round(y / CELL.height),
})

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

export { CELL, moveBy, toCells }
