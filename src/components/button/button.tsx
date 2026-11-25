import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import type { FC } from "react"

import css from "./button.module.css"
import { cn } from "../../utils/cn.js"

type ButtonVariant =
  "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"

type ButtonSize = "default" | "sm" | "lg" | "icon" | "inline"

/**
 * Size `inline` takes only `ghost` and
 * `link`: a raised variant casts the shadow under a border, and `inline` has
 * no padding to give the border its pixel.
 */
type ButtonProps = useRender.ComponentProps<"button"> &
  (
    | {
        /** @default "default" */
        variant?: ButtonVariant
        /** @default "default" */
        size?: Exclude<ButtonSize, "inline">
      }
    | {
        variant: "ghost" | "link"
        size: "inline"
      }
  )

/**
 * Button component with multiple variants and sizes. Pass `render` to draw
 * another element, eg. a link, in the look of a button. Size `inline` is one
 * row high with no side padding, so the button takes the cells of its label,
 * like a word in text. It takes only the `ghost` and `link` variants, which
 * draw no border.
 *
 * @example
 * <Button variant="destructive" size="sm">Delete</Button>
 * <Button variant="ghost" size="inline">Copy</Button>
 * <Button render={<a href="/link" />}>Link styled as Button</Button>
 */
const Button: FC<ButtonProps> = ({
  ref,
  render,
  className,
  variant = "default",
  size = "default",
  ...props
}) =>
  useRender({
    defaultTagName: "button",
    render,
    ref,
    props: mergeProps<"button">(
      {
        className: cn(
          css["base"],
          css[`variant-${variant}`],
          css[`size-${size}`],
          className
        ),
        // A rendered element, eg. a link, takes no button type
        type: render ? undefined : "button",
      },
      props
    ),
  })

Button.displayName = "ASD14Button"

export { Button }
export type { ButtonProps, ButtonVariant, ButtonSize }
