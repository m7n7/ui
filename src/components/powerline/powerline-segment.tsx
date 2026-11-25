import type { FC, ReactNode } from "react"

import css from "./powerline.module.css"
import { cn } from "../../utils/cn.js"
import type { Tone } from "../types.js"

type PowerlineSegmentProps = {
  /** The text, eg. a file name. It may start with an icon */
  children: ReactNode
  /**
   * The role color: the fill is `--asd14-color-<tone>`, the text
   * `--asd14-color-on-<tone>`. Without a tone, the segment reads
   * `--asd14-powerline-bg` and `--asd14-powerline-fg`, which a parent can set
   * to any two colors, and is in reverse video, as a `Tag`
   */
  tone?: Tone
  className?: string
}

/**
 * One segment of a `Powerline`: its text on its fill, with one column of
 * padding on each side, then a triangle of its fill.
 *
 * @example
 * <PowerlineSegment tone="success">main</PowerlineSegment>
 */
const PowerlineSegment: FC<PowerlineSegmentProps> = ({
  children,
  tone,
  className,
}) => (
  <span
    className={cn(
      css["segment"],
      tone === undefined ? undefined : css[`tone-${tone}`],
      className
    )}>
    {children}
  </span>
)

PowerlineSegment.displayName = "ASD14PowerlineSegment"

export { PowerlineSegment }
export type { PowerlineSegmentProps }
