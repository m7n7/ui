import type { FC } from "react"

import css from "./spinner.module.css"
import { cn } from "../../utils/cn.js"

/**
 * The frames, from cli-spinners:
 *
 * - `box-bounce`: a quadrant that steps clockwise, `▖ ▘ ▝ ▗`
 * - `pipe`: a corner of a box that turns, `┤ ┘ ┴ └ ├ ┌ ┬ ┐`
 * - `grow-vertical`: a bar that grows and shrinks, `▁ ▃ ▄ ▅ ▆ ▇`
 * - `box-bounce-2`: a half block that steps clockwise, `▌ ▀ ▐ ▄`
 */
type SpinnerVariant = "box-bounce" | "pipe" | "grow-vertical" | "box-bounce-2"

type SpinnerProps = {
  /**
   * The frames
   *
   * @default "box-bounce"
   */
  "variant"?: SpinnerVariant
  /**
   * Names the wait for screen readers, eg. "Loading the definition"
   *
   * @default "Loading"
   */
  "aria-label"?: string
  "className"?: string
}

/**
 * A mark of one cell that turns while something loads, in the frames of
 * `variant`. It is a `status`, so screen readers announce its label.
 * With reduced motion, it holds still.
 *
 * @example
 * <p>
 *   <Spinner aria-label="Loading the definition" /> Loading
 * </p>
 */
const Spinner: FC<SpinnerProps> = ({
  variant = "box-bounce",
  "aria-label": ariaLabel = "Loading",
  className,
}) => (
  <span
    className={cn(css["base"], css[`variant-${variant}`], className)}
    role="status"
    aria-label={ariaLabel}
  />
)

Spinner.displayName = "ASD14Spinner"

export { Spinner }
export type { SpinnerProps, SpinnerVariant }
