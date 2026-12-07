import type { ComponentProps, FC } from "react"

import css from "./textarea.module.css"
import { blurOnEscape } from "../../utils/blur-on-escape.js"
import { cn } from "../../utils/cn.js"
import type { TextInputProps } from "../text-input/text-input.js"

/**
 * The props of a native `textarea`, but `aria-invalid`: `isInvalid` replaces
 * it. `rows` sets the height, so it takes no `size`
 */
type TextareaProps = Omit<ComponentProps<"textarea">, "aria-invalid"> &
  Pick<TextInputProps, "isInvalid" | "disabled" | "readOnly" | "placeholder">

/**
 * Text input of several lines, in the look of `TextInput`. `rows` sets the
 * lines, and the box is one row taller: half a row above the text and half
 * below. The user cannot resize it, so it stays whole rows. Esc leaves it.
 *
 * Base UI has no textarea, so it renders the native one.
 *
 * @example
 * <Label htmlFor="class-comment">Comment</Label>
 * <Textarea id="class-comment" rows={3} />
 */
const Textarea: FC<TextareaProps> = ({
  className,
  isInvalid = false,
  onKeyDown,
  ...props
}) => (
  <textarea
    className={cn(css["base"], className)}
    {...(isInvalid ? { "aria-invalid": true } : {})}
    {...props}
    onKeyDown={event => {
      onKeyDown?.(event)
      blurOnEscape(event)
    }}
  />
)

Textarea.displayName = "ASD14Textarea"

export { Textarea }
export type { TextareaProps }
