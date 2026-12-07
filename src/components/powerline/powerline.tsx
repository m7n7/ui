import type { FC, ReactNode } from "react"

import css from "./powerline.module.css"
import { cn } from "../../utils/cn.js"

type PowerlineDirection = "right" | "left"

type PowerlineProps = {
  /** The segments, in order, each a `PowerlineSegment` */
  children: ReactNode
  /**
   * Where the triangles point. `right` ends each segment with one, as a
   * terminal's left prompt does. `left` starts each segment with one, as a
   * right prompt does
   *
   * @default "right"
   */
  direction?: PowerlineDirection
  /**
   * Whether `░▒▓` fades into the row from the end the triangles point away
   * from, in the fill of the segment there
   *
   * @default false
   */
  hasTrail?: boolean
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
}

/**
 * Row of segments, as a terminal's powerline prompt draws it: each segment
 * ends in a triangle of its fill, over the start of the next one. It is one
 * row high, and the last triangle takes the column after it. `direction`
 * turns the triangles to the left, and `hasTrail` fades the row in.
 *
 * @example
 * <Powerline hasTrail={true}>
 *   <PowerlineSegment>tsx</PowerlineSegment>
 *   <PowerlineSegment tone="accent">postcss.config.js</PowerlineSegment>
 * </Powerline>
 */
const Powerline: FC<PowerlineProps> = ({
  children,
  direction = "right",
  hasTrail = false,
  className,
}) => (
  <div
    className={cn(
      css["base"],
      css[`direction-${direction}`],
      hasTrail && css["has-trail"],
      className
    )}>
    {children}
  </div>
)

Powerline.displayName = "ASD14Powerline"

export { Powerline }
export type { PowerlineDirection, PowerlineProps }
