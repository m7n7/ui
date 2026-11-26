import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import type { FC } from "react"

import css from "./button.module.css"
import { cn } from "../../utils/cn.js"
import type { Tone } from "../types.js"

/**
 * The look of a button:
 *
 * - `solid`: raised, filled with the tone color
 * - `secondary`: raised, with a neutral fill
 * - `input`: raised, with a field's fill, border and corner radius, eg. a
 *   "Browse" button next to an `Input`
 * - `ghost`: no fill until hover
 * - `link`: its text in the tone color
 */
type ButtonVariant = "solid" | "secondary" | "input" | "ghost" | "link"

type ButtonSize = "default" | "sm" | "lg" | "icon" | "inline"

type ButtonProps = useRender.ComponentProps<"button"> & {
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
        /** @default "default" */
        size?: Exclude<ButtonSize, "inline">
      }
    | {
        /**
         * Size `inline` accepts only `ghost` and `link`. A raised button's
         * shadow would cover the next word and the line below
         */
        variant: "ghost" | "link"
        size: "inline"
      }
  )

/**
 * Pass `render` to draw another element, eg. a link, in the look of a
 * button. Size `inline` is one row high with no side padding, so the button
 * is as wide as its label. It accepts only the `ghost` and `link` variants.
 *
 * @example
 * <Button tone="error" size="sm">Delete</Button>
 * <Button variant="ghost" size="inline">Copy</Button>
 * <Button render={<a href="/link" />}>Link styled as Button</Button>
 */
const Button: FC<ButtonProps> = ({
  ref,
  render,
  className,
  variant = "solid",
  tone = "accent",
  size = "default",
  ...props
}) => {
  // A variable, not a literal: the type of a button's props has no data
  // attributes, and TypeScript checks a literal for unknown keys
  const ownProps = {
    "className": cn(
      css["base"],
      css[`variant-${variant}`],
      css[`size-${size}`],
      className
    ),
    // A rendered element, eg. a link, takes no button type
    "type": render ? undefined : ("button" as const),
    "data-asd14-tone": tone,
  }

  return useRender({
    defaultTagName: "button",
    render,
    ref,
    props: mergeProps<"button">(ownProps, props),
  })
}

Button.displayName = "ASD14Button"

export { Button }
export type { ButtonProps, ButtonVariant, ButtonSize }
