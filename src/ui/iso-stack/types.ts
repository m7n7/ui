import type { ReactNode } from "react"
import type { Tone } from "../types.js"

type IsoCell = {
  /** Key of the cell, unique in its pane */
  id: string
  /** Column of the cell, from 0 */
  column: number
  /** Row of the cell, from 0 */
  row: number
  /** Text shown on hover, and the name screen readers read */
  label?: string
}

type IsoPane = {
  /** Key of the pane, unique in the stack */
  id: string
  /** Name of the pane, for screen readers */
  label: string
  /** Columns of the pane's grid */
  columns: number
  /** Rows of the pane's grid */
  rows: number
  /**
   * Color of the pane's sides and cells
   *
   * @default "accent"
   */
  tone?: Tone
  /** The cells that take the tone of the pane. The other squares of the grid only show as lines */
  cells?: IsoCell[]
}

type IsoLevel = {
  /** Key of the level, unique in the stack */
  id: string
  /** The panes of the level, side by side */
  panes: IsoPane[]
  /** Shows beside the level, at the start, eg. its owner */
  start?: ReactNode
  /** Shows beside the level, at the end, eg. its title and list */
  end?: ReactNode
}

type IsoLink = {
  /** A pane, `"<pane id>"`, or a cell, `"<pane id>/<cell id>"` */
  from: string
  /** A pane, `"<pane id>"`, or a cell, `"<pane id>/<cell id>"` */
  to: string
  /** Text beside the link */
  label?: string
  /**
   * Line of the link
   *
   * @default "solid"
   */
  variant?: "solid" | "dashed"
}

export type { IsoCell, IsoLevel, IsoLink, IsoPane }
