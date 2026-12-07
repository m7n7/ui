import type { IsoCamera, IsoCell } from "../types.js"

/** The side of a block at zoom 1, in pixels */
const BLOCK_SIDE = 16

type WorldPoint = {
  /** Along the columns, in cells */
  u: number
  /** Along the rows, in cells */
  v: number
  /** Up, in blocks */
  z: number
}

type ScreenPoint = {
  left: number
  top: number
}

type Face = {
  points: ScreenPoint[]
  /** Which side of the block it shows on, for its shade */
  side: "top" | "left" | "right"
}

/**
 * Turn a camera into its projection: it moves a point by the camera, turns
 * it around the vertical axis, then draws it in 2:1 isometric, the camera at
 * (0, 0) of the screen.
 *
 * `isCrisp` rounds every corner to a whole pixel.
 *
 * @example
 * const { toScreen } = toProjection({ x: 0, y: 0, zoom: 1, angle: 0 })
 * toScreen({ u: 0.5, v: -0.5, z: 0 })
 * // => { left: 16, top: 0 }
 */
const toProjection = (
  { x, y, zoom, angle }: IsoCamera,
  { isCrisp = false }: { isCrisp?: boolean } = {}
) => {
  const radians = (angle * Math.PI) / 180
  const cos = Math.cos(radians)
  const sin = Math.sin(radians)
  const side = BLOCK_SIDE * zoom
  const round = isCrisp ? Math.round : (value: number) => value

  const turn = (u: number, v: number) => ({
    u: u * cos - v * sin,
    v: u * sin + v * cos,
  })

  const toScreen = (point: WorldPoint): ScreenPoint => {
    const turned = turn(point.u - x, point.v - y)

    return {
      left: round((turned.u - turned.v) * side),
      top: round(((turned.u + turned.v) * side) / 2 - point.z * side),
    }
  }

  /** Nearer to the viewer is larger: a later draw covers an earlier one */
  const toDepth = (cell: IsoCell) => {
    const turned = turn(cell.x, cell.y)

    return turned.u + turned.v
  }

  /** The move across the plane, in cells, that a move on the screen shows */
  const toPlaneDelta = (left: number, top: number) => {
    const turnedU = (left / side + (2 * top) / side) / 2
    const turnedV = ((2 * top) / side - left / side) / 2

    return {
      u: turnedU * cos + turnedV * sin,
      v: -turnedU * sin + turnedV * cos,
    }
  }

  /**
   * The side of a block a face shows on, by its outward direction on the
   * plane. `undefined` when the face looks away from the viewer
   */
  const findFacing = (u: number, v: number) => {
    const turned = turn(u, v)

    if (turned.u + turned.v <= 1e-9) return undefined

    return turned.u - turned.v > 0 ? "right" : "left"
  }

  return { toScreen, toDepth, toPlaneDelta, findFacing }
}

type Projection = ReturnType<typeof toProjection>

type CellCorners = [WorldPoint, WorldPoint, WorldPoint, WorldPoint]

/** The 4 corners of a cell, at height `z`, clockwise from the back */
const toCellCorners = ({ x, y }: IsoCell, z: number): CellCorners => [
  { u: x - 0.5, v: y - 0.5, z },
  { u: x + 0.5, v: y - 0.5, z },
  { u: x + 0.5, v: y + 0.5, z },
  { u: x - 0.5, v: y + 0.5, z },
]

/** The 4 sides of a cube, each as its outward direction and its 2 corners */
const SIDES = [
  { u: 0, v: -1, corners: [0, 1] },
  { u: 1, v: 0, corners: [1, 2] },
  { u: 0, v: 1, corners: [2, 3] },
  { u: -1, v: 0, corners: [3, 0] },
] as const

const formatPoints = (points: readonly ScreenPoint[]): string =>
  points.map(({ left, top }) => `${left},${top}`).join(" ")

/**
 * Find the faces of a block the viewer sees: the 1 or 2 sides that face the
 * viewer, then its top.
 *
 * @example
 * findBlockFaces({ x: 0, y: 0 }, projection).map(face => face.side)
 * // => ["right", "left", "top"]
 */
const findBlockFaces = (cell: IsoCell, projection: Projection): Face[] => {
  const bottom = toCellCorners(cell, 0)
  const top = toCellCorners(cell, 1)
  const faces: Face[] = []

  for (const { u, v, corners } of SIDES) {
    const side = projection.findFacing(u, v)

    if (side !== undefined) {
      const [a, b] = corners
      faces.push({
        side,
        points: [bottom[a], bottom[b], top[b], top[a]].map(projection.toScreen),
      })
    }
  }

  faces.push({ side: "top", points: top.map(projection.toScreen) })

  return faces
}

/**
 * Format the outline of a cell at height 0, for an SVG `points`.
 *
 * @example
 * formatCellPoints({ x: 0, y: 0 }, projection)
 * // => "0,-8 16,0 0,8 -16,0"
 */
const formatCellPoints = (cell: IsoCell, projection: Projection): string =>
  formatPoints(toCellCorners(cell, 0).map(projection.toScreen))

/**
 * Format the 12 edges of a block as one SVG path, for its wireframe.
 *
 * @example
 * formatWireframe({ x: 0, y: 0 }, projection)
 * // => "M0,-8L16,0L0,8L-16,0ZM0,-24…"
 */
const formatWireframe = (cell: IsoCell, projection: Projection): string => {
  const bottom = toCellCorners(cell, 0).map(projection.toScreen)
  const top = toCellCorners(cell, 1).map(projection.toScreen)
  const toRing = (points: ScreenPoint[]) =>
    `M${points.map(({ left, top: y }) => `${left},${y}`).join("L")}Z`
  const pillars = bottom
    .map((point, index) => {
      const above = top[index] ?? point
      return `M${point.left},${point.top}L${above.left},${above.top}`
    })
    .join("")

  return `${toRing(bottom)}${toRing(top)}${pillars}`
}

export {
  BLOCK_SIDE,
  findBlockFaces,
  formatCellPoints,
  formatPoints,
  formatWireframe,
  toProjection,
}
export type { Face, Projection, ScreenPoint, WorldPoint }
