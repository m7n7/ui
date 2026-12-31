import { CELL } from "../../../utils/cell-size.js"
import type { CellPosition, RoutedEnd } from "../types.js"

/** The columns an edge runs straight out of or into a port, at least */
const LEAD = 2

/** The pixels a corner cuts, as `--mtnt-radius-sm` at 100% */
const RADIUS = 3

/** The middle of the pixel where Cell Lines draws `│` in a column and `─` in a row */
const toPixel = ({ x, y }: CellPosition): CellPosition => ({
  x: x * CELL.width + 3.5,
  y: y * CELL.height + 7.5,
})

/** The point `RADIUS` pixels from a corner, on the way to its neighbor */
const toCornerEnd = (
  corner: CellPosition,
  neighbor: CellPosition
): CellPosition => ({
  x: corner.x + Math.sign(neighbor.x - corner.x) * RADIUS,
  y: corner.y + Math.sign(neighbor.y - corner.y) * RADIUS,
})

const toMirrored = ({ x, y, side }: RoutedEnd): RoutedEnd => ({
  x: -x,
  y,
  side: side === "left" ? "right" : "left",
})

/**
 * The cells an edge turns at, between its ends. An input to the right of the output
 * takes one step, just before the input: a node between the two would hide a step
 * halfway. An input to its left takes the row halfway, or 4 rows under both when they
 * share one. An input to the right in the same row needs no turn.
 *
 * Two ports on the same side of their nodes take one step past both. An output on the
 * left takes the path of one on the right, mirrored
 */
const findCorners = (
  from: RoutedEnd,
  to: RoutedEnd,
  lane: number
): readonly CellPosition[] => {
  if (from.side === "left") {
    return findCorners(toMirrored(from), toMirrored(to), lane).map(
      ({ x, y }) => ({ x: -x, y })
    )
  }

  if (to.side === "right") {
    const column = Math.max(from.x, to.x) + LEAD + lane

    return [
      { x: column, y: from.y },
      { x: column, y: to.y },
    ]
  }

  if (to.y === from.y && to.x >= from.x) return []

  if (to.x - from.x >= 2 * LEAD) {
    const column = Math.max(from.x + LEAD, to.x - LEAD - lane)

    return [
      { x: column, y: from.y },
      { x: column, y: to.y },
    ]
  }

  const row =
    Math.abs(to.y - from.y) < 2 ? from.y + 4 : Math.round((from.y + to.y) / 2)

  return [
    { x: from.x + LEAD, y: from.y },
    { x: from.x + LEAD, y: row },
    { x: to.x - LEAD - lane, y: row },
    { x: to.x - LEAD - lane, y: to.y },
  ]
}

/**
 * Find the shortest steps of an edge between two cells. The edges into one node each
 * take their own `lane`, a column further from the node where there is room, so their
 * steps stay apart.
 *
 * @example
 * findStepRoute({ x: 0, y: 0, side: "right" }, { x: 10, y: 2, side: "left" })
 * // => [{ x: 0, y: 0 }, { x: 8, y: 0 }, { x: 8, y: 2 }, { x: 10, y: 2 }]
 */
const findStepRoute = (
  from: RoutedEnd,
  to: RoutedEnd,
  { lane = 0 }: { lane?: number } = {}
): readonly CellPosition[] => [
  { x: from.x, y: from.y },
  ...findCorners(from, to, lane),
  { x: to.x, y: to.y },
]

/**
 * Format the cells an edge turns at as an SVG path: straight lines on the pixels of
 * `─` and `│`, with the kit's 3px corners. It counts in the pixels of a cell at 100%,
 * and the SVG scales it to the zoom.
 *
 * @example
 * formatRoute([{ x: 0, y: 0 }, { x: 4, y: 0 }]) // => "M3.5 7.5L35.5 7.5"
 */
const formatRoute = (route: readonly CellPosition[]): string => {
  const points = route.map(toPixel)

  return points
    .map((point, index) => {
      const previous = points[index - 1]
      const next = points[index + 1]

      if (previous === undefined) return `M${point.x} ${point.y}`
      if (next === undefined) return `L${point.x} ${point.y}`

      const start = toCornerEnd(point, previous)
      const end = toCornerEnd(point, next)

      return `L${start.x} ${start.y}Q${point.x} ${point.y} ${end.x} ${end.y}`
    })
    .join("")
}

export { findStepRoute, formatRoute }
