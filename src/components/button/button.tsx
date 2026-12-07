import { Button as BaseButton } from "@base-ui/react/button"
import type { ComponentProps, FC } from "react"

import css from "./button.module.css"
import { cn } from "../../utils/cn.js"
import type { Tone } from "../types.js"

/**
 * The look of a button:
 *
 * - `solid`: raised, filled with the tone color
 * - `secondary`: raised, with a neutral fill
 * - `input`: raised, with a field's fill, border and corner radius, eg. a
 *   "Browse" button next to a `TextInput`
 * - `ghost`: no fill until hover
 * - `link`: its text in the tone color
 */
type ButtonVariant = "solid" | "secondary" | "input" | "ghost" | "link"

type ButtonSize = "md" | "sm" | "lg" | "icon" | "inline"

type ButtonProps = Omit<ComponentProps<"button">, "className"> & {
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
  /**
   * The role color of the button. `solid` fills with it, and `link` colors
   * its text with it. The other variants ignore it
   *
   * @default "accent"
   */
  tone?: Tone
} & (
    | {
        /** @default "solid" */
        variant?: ButtonVariant
        /** @default "md" */
        size?: Exclude<ButtonSize, "inline">
      }
    | {
        variant: "ghost" | "link"
        /**
         * Size `inline` accepts only `ghost` and `link`. A raised button's
         * shadow would cover the next word and the line below
         */
        size: "inline"
      }
  )

/**
 * A rectangle of various looks, tones and sizes, which the user clicks to run
 * an action.
 *
 * @example
 * <Button tone="error" size="sm">Delete</Button>
 * <Button variant="ghost" size="inline">Copy</Button>
 *
 * @see {@link Link} to go to a page, in a button's look
 */
const Button: FC<ButtonProps> = ({
  className,
  variant = "solid",
  tone = "accent",
  size = "md",
  type = "button",
  ...props
}) => (
  <BaseButton
    {...props}
    type={type}
    focusableWhenDisabled={true}
    className={cn(
      css["base"],
      css[`variant-${variant}`],
      css[`size-${size}`],
      `tone-${tone}`,
      className
    )}
  />
)

Button.displayName = "ASD14Button"

export { Button }
export type { ButtonProps, ButtonVariant, ButtonSize }
