/* eslint-disable react/forbid-dom-props --
   The fill takes the color of a token, known at render */

import type { FC } from "react"

import css from "./index.module.css"

type ChipProps = {
  /** A CSS color for the fill, eg. `var(--asd14-bg-primary)` */
  background: string
}

/**
 * Show a color as a fill of 2 columns by 1 row.
 *
 * @example
 * <Chip background="var(--asd14-bg-primary)" />
 */
const Chip: FC<ChipProps> = ({ background }) => (
  <span className={css["chip"]} style={{ background }} />
)

export { Chip }
export type { ChipProps }
