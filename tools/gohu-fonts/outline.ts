/**
 * Trace the lit pixels of a bitmap into closed contours.
 */

/**
 * Get the item at an index that wraps around both ends of a list.
 *
 * @throws {RangeError} When the list is empty
 * @example
 * getWrapped(["a", "b", "c"], -1)
 * // => "c"
 */
const getWrapped = <T>(list: readonly T[], index: number): T => {
  const item = list[((index % list.length) + list.length) % list.length]
  if (item === undefined) {
    throw new RangeError("Cannot index an empty list")
  }
  return item
}

type Point = { x: number; y: number }

/**
 * Measure the turn at `via`, on the way from `from` to `to`: positive to the
 * left, zero straight on, negative to the right.
 */
const measureTurn = (from: Point, via: Point, to: Point): number =>
  (via.x - from.x) * (to.y - via.y) - (via.y - from.y) * (to.x - via.x)

type Edge = { from: Point; to: Point }

/**
 * Format a point as a key of a `Map`.
 */
const formatPointKey = (point: Point): string => `${point.x},${point.y}`

/**
 * List the edges around the lit pixels of a bitmap, without the edges two lit
 * pixels share. Each pixel is a unit square, with y up from the bottom row.
 */
const toBoundaryEdges = (rows: boolean[][]): Edge[] => {
  const edges = new Map<string, Edge>()
  rows.forEach((row, rowIndex) => {
    const y = rows.length - 1 - rowIndex
    row.forEach((isLit, x) => {
      if (!isLit) {
        return
      }
      // Counter-clockwise, so a shared edge runs the other way in the neighbor
      const square: Edge[] = [
        { from: { x, y }, to: { x: x + 1, y } },
        { from: { x: x + 1, y }, to: { x: x + 1, y: y + 1 } },
        { from: { x: x + 1, y: y + 1 }, to: { x, y: y + 1 } },
        { from: { x, y: y + 1 }, to: { x, y } },
      ]
      for (const edge of square) {
        const sharedKey = `${formatPointKey(edge.to)}>${formatPointKey(edge.from)}`
        if (edges.has(sharedKey)) {
          edges.delete(sharedKey)
        } else {
          edges.set(
            `${formatPointKey(edge.from)}>${formatPointKey(edge.to)}`,
            edge
          )
        }
      }
    })
  })
  return [...edges.values()]
}

/**
 * Get the edge that turns most to the left after an incoming edge.
 *
 * @throws {RangeError} When there is no next edge, ie. the contour is open
 */
const getLeftmostEdge = (incoming: Edge, nextEdges: Edge[]): Edge => {
  const [leftmost] = nextEdges.toSorted(
    (a, b) =>
      measureTurn(incoming.from, incoming.to, b.to) -
      measureTurn(incoming.from, incoming.to, a.to)
  )
  if (!leftmost) {
    throw new RangeError(`Open contour at ${formatPointKey(incoming.to)}`)
  }
  return leftmost
}

/**
 * Chain edges into closed contours, as lists of points. Where two contours
 * touch at a corner, turn left, so each contour keeps to its own pixels.
 */
const toContours = (edges: Edge[]): Point[][] => {
  const edgesByStart = Map.groupBy(edges, edge => formatPointKey(edge.from))
  const unusedEdges = new Set(edges)
  const contours: Point[][] = []
  for (const firstEdge of edges) {
    if (!unusedEdges.has(firstEdge)) {
      continue
    }
    const contour: Point[] = []
    let edge = firstEdge
    do {
      unusedEdges.delete(edge)
      contour.push(edge.from)
      edge = getLeftmostEdge(
        edge,
        edgesByStart.get(formatPointKey(edge.to)) ?? []
      )
    } while (edge !== firstEdge)
    contours.push(contour)
  }
  return contours
}

/**
 * Join the collinear points of a closed contour, so only its corners remain.
 */
const joinCollinearPoints = (contour: Point[]): Point[] =>
  contour.filter(
    (point, index) =>
      measureTurn(
        getWrapped(contour, index - 1),
        point,
        getWrapped(contour, index + 1)
      ) !== 0
  )

/**
 * Trace the lit pixels of a bitmap into closed contours, in pixels, with y up
 * from the bottom row. Outer contours run counter-clockwise and holes
 * clockwise, so the nonzero rule keeps the holes.
 *
 * @example
 * toOutline([[true, true]])
 * // => [[{ x: 0, y: 0 }, { x: 2, y: 0 }, { x: 2, y: 1 }, { x: 0, y: 1 }]]
 */
const toOutline = (rows: boolean[][]): Point[][] =>
  toContours(toBoundaryEdges(rows)).map(joinCollinearPoints)

export { getWrapped, toOutline }
export type { Point }
