import { clamp } from "./step.js"

type Point = { x: number; y: number }

type Bounds = {
  minX: number
  maxX: number
  minY: number
  maxY: number
}

/**
 * Find the box around points: the smallest rectangle that contains them all,
 * grown by `padding` on each side.
 *
 * @example
 * toBounds([{ x: 0, y: 0 }, { x: 4, y: 1 }], { padding: 2 })
 * // => { minX: -2, maxX: 6, minY: -2, maxY: 3 }
 */
const toBounds = (
  points: readonly Point[],
  { padding = 0 }: { padding?: number } = {}
): Bounds => {
  const xs = points.map(point => point.x)
  const ys = points.map(point => point.y)

  return {
    minX: Math.min(...xs) - padding,
    maxX: Math.max(...xs) + padding,
    minY: Math.min(...ys) - padding,
    maxY: Math.max(...ys) + padding,
  }
}

/**
 * Keep a point inside a box. The point's other fields stay as they are.
 *
 * @example
 * clampToBounds({ x: 9, y: 0, zoom: 1 }, { minX: -2, maxX: 6, minY: -2, maxY: 2 })
 * // => { x: 6, y: 0, zoom: 1 }
 */
const clampToBounds = <T extends Point>(point: T, bounds: Bounds): T => ({
  ...point,
  x: clamp(point.x, { min: bounds.minX, max: bounds.maxX }),
  y: clamp(point.y, { min: bounds.minY, max: bounds.maxY }),
})

/**
 * Find the center of a box.
 *
 * @example
 * toBoundsCenter({ minX: -2, maxX: 5, minY: -2, maxY: 2 })
 * // => { x: 1.5, y: 0 }
 */
const toBoundsCenter = ({ minX, maxX, minY, maxY }: Bounds): Point => ({
  x: (minX + maxX) / 2,
  y: (minY + maxY) / 2,
})

export { clampToBounds, toBounds, toBoundsCenter }
export type { Bounds, Point }
