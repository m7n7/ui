type IsoPlane = {
  /** Key of the plane, unique in the scene */
  id: string
  /** What the status line calls the plane, eg. "Product domain". Without it, its `id` */
  name?: string
  /** Any CSS color, eg. a palette token */
  gridColor: string
  /** Any CSS color. Without it, blocks take `gridColor` */
  blockColor?: string
}

type IsoBlock = {
  /** Key of the block, unique in the scene */
  id: string
  /** The `id` of its plane */
  planeId: string
  /** The column of its cell. The origin is 0, and left of it is negative */
  x: number
  /** The row of its cell. The origin is 0, and behind it is negative */
  y: number
}

type IsoCamera = {
  /** The column the scene centers on, in cells, any fraction */
  x: number
  /** The row the scene centers on, in cells, any fraction */
  y: number
  /** The scale of a block, from 0.5 to 2 */
  zoom: number
  /** The turn around the vertical axis, in degrees */
  angle: number
}

/**
 * What the pointer does: in `normal`, a click selects a block. In `edit`, a
 * click adds a block, and `x` deletes the block under the pointer
 */
type IsoMode = "normal" | "edit"

/** A cell of a plane, at a whole column and row */
type IsoCell = {
  /** The column. At angle 0, it grows down and to the right on the screen */
  x: number
  /** The row. At angle 0, it grows down and to the left on the screen */
  y: number
}

export type { IsoBlock, IsoCamera, IsoCell, IsoMode, IsoPlane }
