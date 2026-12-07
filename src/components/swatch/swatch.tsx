/* eslint-disable react/forbid-dom-props --
   The fill takes a color known only at render, eg. a token's value */

import type { FC } from "react"

import css from "./swatch.module.css"
import { cn } from "../../utils/cn.js"

type SwatchProps = {
  /** Any CSS color, eg. `var(--mtnt-color-accent)` or `#83a598` */
  color: string
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
}

/**
 * A sample of a color, 2 columns by 1 row.
 *
 * @example
 * <Swatch color="var(--mtnt-color-accent)" />
 *
 * @see {@link ColorSelect} to pick a color
 */
const Swatch: FC<SwatchProps> = ({ color, className }) => (
  <span
    className={cn(css["base"], className)}
    style={{ backgroundColor: color }}
  />
)

Swatch.displayName = "MTNTSwatch"

export { Swatch }
export type { SwatchProps }
