type IsoPoint3 = {
  /** Along the columns of a pane */
  x: number
  /** Along the rows of a pane */
  y: number
  /** Up. A level below another has a lower `z` */
  z: number
}

type ScreenPoint = {
  left: number
  top: number
}

type ToScreenFn = (point: IsoPoint3) => ScreenPoint

/**
 * Project a point of the stack onto the screen, in 2:1 pixel isometric.
 *
 * @example
 * toScreen({ x: 32, y: 0, z: 0 })
 * // => { left: 32, top: 16 }
 * toScreen({ x: 0, y: 32, z: 10 })
 * // => { left: -32, top: 6 }
 */
const toScreen: ToScreenFn = ({ x, y, z }) => ({
  left: x - y,
  top: (x + y) / 2 - z,
})

type OffsetPolygonFn = (
  points: readonly ScreenPoint[],
  distance: number
) => ScreenPoint[]

/**
 * Grow a convex polygon outward by `distance`: move each edge along its
 * normal, then join neighbouring edges at their crossing (a miter offset).
 *
 * @example
 * offsetPolygon(
 *   [{ left: 0, top: 0 }, { left: 4, top: 0 }, { left: 4, top: 4 }, { left: 0, top: 4 }],
 *   1,
 * )
 * // => corners (-1,-1), (5,-1), (5,5), (-1,5)
 */
const offsetPolygon: OffsetPolygonFn = (points, distance) => {
  const count = points.length
  const centre = {
    left: points.reduce((sum, point) => sum + point.left, 0) / count,
    top: points.reduce((sum, point) => sum + point.top, 0) / count,
  }
  // Each edge as a point on the moved line, and its direction
  const edges = points.map((a, index) => {
    const b = points[(index + 1) % count] ?? a
    const dx = b.left - a.left
    const dy = b.top - a.top
    const length = Math.hypot(dx, dy) || 1
    let nx = dy / length
    let ny = -dx / length

    if (nx * (a.left - centre.left) + ny * (a.top - centre.top) < 0) {
      nx = -nx
      ny = -ny
    }

    return {
      left: a.left + nx * distance,
      top: a.top + ny * distance,
      dx,
      dy,
    }
  })

  return points.map((_, index) => {
    const previous = edges[(index + count - 1) % count]
    const next = edges[index]

    if (previous === undefined || next === undefined) {
      return { left: 0, top: 0 }
    }

    const denominator = previous.dx * next.dy - previous.dy * next.dx
    const t =
      ((next.left - previous.left) * next.dy -
        (next.top - previous.top) * next.dx) /
      denominator

    return {
      left: previous.left + previous.dx * t,
      top: previous.top + previous.dy * t,
    }
  })
}

export { offsetPolygon, toScreen }
export type { IsoPoint3, OffsetPolygonFn, ScreenPoint, ToScreenFn }
