import type { FC, ReactNode } from "react"

import css from "./powerline.module.css"
import { cn } from "../../utils/cn.js"
import { Tooltip } from "../tooltip/tooltip.js"
import type { Tone } from "../types.js"

type PowerlineSegmentVariant = "solid" | "soft"

type PowerlineSegmentProps = {
  /** The text, eg. a file name. It may start with an icon */
  "children": ReactNode
  /**
   * The role color: the fill is `--asd14-color-<tone>`, the text
   * `--asd14-color-on-<tone>`. Without a tone, the segment reads
   * `--asd14-powerline-bg` and `--asd14-powerline-fg`, which a parent can set
   * to any two colors, and is in reverse video, as a `Tag`
   */
  "tone"?: Tone
  /**
   * `solid` fills the segment and ends it with a triangle of its fill. `soft`
   * leaves it on the row's background, in the secondary text color, and parts
   * it from its neighbor with a thin chevron, as lualine parts the items of
   * one section. A tone colors a soft segment's text
   *
   * @default "solid"
   */
  "variant"?: PowerlineSegmentVariant
  /** A note over the segment on hover, eg. what its number means. `\n` breaks a line */
  "tooltip"?: ReactNode
  /** Makes the segment a button that calls it */
  "onClick"?: () => void
  /** Names a button segment for screen readers, eg. when it shows an icon */
  "aria-label"?: string
  /**
   * Whether a button segment is on, eg. a panel it shows
   */
  // eslint-disable-next-line react/boolean-prop-naming -- the rule cannot read a quoted key
  "isPressed"?: boolean
  /** Classes on the root element, eg. a utility like `stack-2` */
  "className"?: string
}

/**
 * One segment of a `Powerline`: its text on its fill, with one column of
 * padding on each side, then a triangle of its fill. With `onClick`, it is a
 * button, as a status line's segment that acts.
 *
 * @example
 * <PowerlineSegment tone="success">main</PowerlineSegment>
 *
 * @example
 * <PowerlineSegment tooltip={"Zoom\nShift + wheel"} onClick={resetZoom}>
 *   125%
 * </PowerlineSegment>
 */
const PowerlineSegment: FC<PowerlineSegmentProps> = ({
  children,
  tone,
  variant = "solid",
  tooltip,
  onClick,
  "aria-label": ariaLabel,
  isPressed,
  className,
}) => {
  const segment =
    onClick === undefined ? (
      <span
        className={cn(
          css["segment"],
          css[`variant-${variant}`],
          tone !== undefined && css["has-tone"],
          tone !== undefined && `tone-${tone}`,
          className
        )}
        aria-label={ariaLabel}>
        {children}
      </span>
    ) : (
      <button
        type="button"
        className={cn(
          css["segment"],
          css[`variant-${variant}`],
          css["is-button"],
          tone !== undefined && css["has-tone"],
          tone !== undefined && `tone-${tone}`,
          className
        )}
        aria-label={ariaLabel}
        aria-pressed={isPressed}
        onClick={onClick}>
        {children}
      </button>
    )

  return tooltip === undefined ? (
    segment
  ) : (
    <Tooltip content={tooltip}>{segment}</Tooltip>
  )
}

PowerlineSegment.displayName = "ASD14PowerlineSegment"

export { PowerlineSegment }
export type { PowerlineSegmentProps, PowerlineSegmentVariant }
