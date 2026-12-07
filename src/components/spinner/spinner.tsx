import type { FC } from "react"

import css from "./spinner.module.css"
import { cn } from "../../utils/cn.js"
import type { Tone } from "../types.js"

/**
 * The frames, from cli-spinners:
 *
 * - `box-bounce`: a quadrant that steps clockwise, `▖ ▘ ▝ ▗`
 * - `box-bounce-2`: a half block that steps clockwise, `▌ ▀ ▐ ▄`
 * - `pipe`: a corner of a box that turns, `┤ ┘ ┴ └ ├ ┌ ┬ ┐`
 * - `grow-vertical`: a bar that grows and shrinks, `▁ ▃ ▄ ▅ ▆ ▇`
 * - `dots-2`: a gap that runs around 8 dots, `⣾ ⣽ ⣻ ⢿`
 * - `bouncing-bar`: a bar of 6 cells that fills from left and right, `[=== ]`
 */
type SpinnerVariant =
  | "box-bounce"
  | "box-bounce-2"
  | "pipe"
  | "grow-vertical"
  | "dots-2"
  | "bouncing-bar"

/**
 * The scale of the glyphs:
 *
 * - `md`: one row, as the text around it
 * - `lg`: two rows, each glyph twice as wide and high
 */
type SpinnerSize = "md" | "lg"

type SpinnerProps = {
  /**
   * The frames
   *
   * @default "dots-2"
   */
  "variant"?: SpinnerVariant
  /**
   * The color of the glyphs. Without it, the tertiary text color
   */
  "tone"?: Tone
  /**
   * The scale of the glyphs
   *
   * @default "md"
   */
  "size"?: SpinnerSize
  /**
   * Names the wait for screen readers, eg. "Loading the definition"
   *
   * @default "Loading"
   */
  "aria-label"?: string
  /** Classes on the root element, eg. a utility like `stack-2` */
  "className"?: string
}

/**
 * A mark that turns while something loads, in the frames of `variant`. It is a `status`, so screen readers announce its label.
 * With reduced motion, it holds still.
 *
 * @example
 * <p>
 *   <Spinner aria-label="Loading the definition" /> Loading
 * </p>
 */
const Spinner: FC<SpinnerProps> = ({
  variant = "dots-2",
  tone,
  size = "md",
  "aria-label": ariaLabel = "Loading",
  className,
}) => (
  <span
    className={cn(
      css["base"],
      css[`variant-${variant}`],
      css[`size-${size}`],
      tone !== undefined && `tone-${tone}`,
      className
    )}
    role="status"
    aria-label={ariaLabel}
  />
)

Spinner.displayName = "ASD14Spinner"

export { Spinner }
export type { SpinnerProps, SpinnerSize, SpinnerVariant }
