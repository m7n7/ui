import { toBounds } from "../../../utils/bounds.js"
import type { Bounds } from "../../../utils/bounds.js"
import type { IsoCell } from "../types.js"

/** How far the grid reaches from the origin and from each block, in cells */
const GRID_REACH = 2

/** The opacity a line loses per cell of distance */
const FADE_STEP = 0.2

type GridCell = IsoCell & {
  /** Cells to the nearest block, or to the origin, along columns, rows or diagonals */
  distance: number
}

/** A line of the grid, from one corner of a cell to the next */
type GridLine = {
  from: { u: number; v: number }
  to: { u: number; v: number }
  opacity: number
}

const formatCellKey = ({ x, y }: IsoCell) => `${x}:${y}`

/**
 * List the cells the grid reaches around: the origin, then each block.
 *
 * @example
 * toAnchors([{ x: 2, y: 0 }]) // => [{ x: 0, y: 0 }, { x: 2, y: 0 }]
 */
const toAnchors = (blocks: readonly IsoCell[]): IsoCell[] => [
  { x: 0, y: 0 },
  ...blocks,
]

/**
 * Find the grid box: the smallest rectangle that contains every cell of the
 * grid.
 *
 * @example
 * toGridBox([{ x: 4, y: 0 }])
 * // => { minX: -2, maxX: 6, minY: -2, maxY: 2 }
 */
const toGridBox = (blocks: readonly IsoCell[]): Bounds =>
  toBounds(toAnchors(blocks), { padding: GRID_REACH })

/**
 * Find the empty cells of a plane's grid: every cell at most 2 cells from the
 * origin or from one of its blocks, counted along columns, rows or diagonals.
 *
 * @example
 * findGridCells([]).length
 * // => 25, the 5×5 around the origin
 */
const findGridCells = (blocks: readonly IsoCell[]): GridCell[] => {
  const anchors = toAnchors(blocks)
  const taken = new Set(blocks.map(formatCellKey))
  const cells = new Map<string, GridCell>()

  for (const anchor of anchors) {
    for (let dx = -GRID_REACH; dx <= GRID_REACH; dx++) {
      for (let dy = -GRID_REACH; dy <= GRID_REACH; dy++) {
        const cell = { x: anchor.x + dx, y: anchor.y + dy }
        const key = formatCellKey(cell)
        const distance = Math.max(Math.abs(dx), Math.abs(dy))
        const known = cells.get(key)

        if (
          !taken.has(key) &&
          (known === undefined || distance < known.distance)
        ) {
          cells.set(key, { ...cell, distance })
        }
      }
    }
  }

  return [...cells.values()]
}

/**
 * Find the lines of a plane's grid, each once. A line fades 20% per cell of
 * distance, the mean of the cells on its two sides. A block's cell counts as
 * 0, and outside the grid as 3.
 *
 * @example
 * findGridLines(findGridCells([]), []).length
 * // => 60, the 6 + 6 lines of a 5×5 grid, 5 cells long each
 */
const findGridLines = (
  cells: readonly GridCell[],
  blocks: readonly IsoCell[]
): GridLine[] => {
  const distances = new Map<string, number>([
    ...blocks.map(block => [formatCellKey(block), 0] as const),
    ...cells.map(cell => [formatCellKey(cell), cell.distance] as const),
  ])
  const toDistance = (cell: IsoCell) =>
    distances.get(formatCellKey(cell)) ?? GRID_REACH + 1
  const lines = new Map<string, GridLine>()

  const addLine = (
    key: string,
    line: Omit<GridLine, "opacity">,
    sides: [IsoCell, IsoCell]
  ) => {
    if (lines.has(key)) return

    const mean = (toDistance(sides[0]) + toDistance(sides[1])) / 2
    lines.set(key, { ...line, opacity: 1 - mean * FADE_STEP })
  }

  for (const { x, y } of cells) {
    // The line behind the cell and the one in front, along the columns
    for (const v of [y - 0.5, y + 0.5]) {
      addLine(
        `u:${x}:${v}`,
        { from: { u: x - 0.5, v }, to: { u: x + 0.5, v } },
        [
          { x, y: v - 0.5 },
          { x, y: v + 0.5 },
        ]
      )
    }

    // The line left of the cell and the one right of it, along the rows
    for (const u of [x - 0.5, x + 0.5]) {
      addLine(
        `v:${u}:${y}`,
        { from: { u, v: y - 0.5 }, to: { u, v: y + 0.5 } },
        [
          { x: u - 0.5, y },
          { x: u + 0.5, y },
        ]
      )
    }
  }

  return [...lines.values()]
}

export { GRID_REACH, findGridCells, findGridLines, toGridBox }
export type { GridCell, GridLine }
