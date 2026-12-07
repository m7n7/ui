import { Input as BaseInput } from "@base-ui/react/input"
import type { FC } from "react"

import css from "./text-input.module.css"
import { blurOnEscape } from "../../utils/blur-on-escape.js"
import { cn } from "../../utils/cn.js"

/** The height of a text field, as Button's sizes */
type TextInputSize = "sm" | "md" | "lg"

/**
 * The props of a native `input`, but `size` and `aria-invalid`: `size` and
 * `isInvalid` replace them. `onChange` gets the native event
 */
type TextInputProps = Omit<
  BaseInput.Props,
  "className" | "render" | "onValueChange" | "size" | "aria-invalid"
> & {
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
  /**
   * Sets the height, as Button's sizes: 1, 2 or 3 rows
   *
   * @default "md"
   */
  size?: TextInputSize
  /**
   * Marks the value wrong: it sets `aria-invalid`, which turns the edge red. A
   * `Field` with an `error` sets it too
   *
   * @default false
   */
  isInvalid?: boolean
  /**
   * Keeps the user from focusing or changing the value. The text dims
   *
   * @default false
   */
  // eslint-disable-next-line react/boolean-prop-naming -- the native name
  disabled?: boolean
  /**
   * Lets the user focus, select and copy the value, but not change it. The
   * text takes the secondary color, and the fill stays on focus
   *
   * @default false
   */
  // eslint-disable-next-line react/boolean-prop-naming -- the native name
  readOnly?: boolean
  /** Shows in the field while it is empty, in the muted color */
  placeholder?: string
}

/**
 * Text input on a fill: one line of text, centered in the rows of its `size`,
 * 2 by default. Name it with a `Field`, a `Label`, or `aria-label`. Esc
 * leaves it.
 *
 * @example
 * <Label htmlFor="class-name">Name</Label>
 * <TextInput id="class-name" placeholder="Person" />
 */
const TextInput: FC<TextInputProps> = ({
  className,
  size = "md",
  isInvalid = false,
  onKeyDown,
  ...props
}) => (
  <BaseInput
    className={cn(css["base"], css[`size-${size}`], className)}
    // Only a wrong value sets it, so a `Field`'s own `aria-invalid` stays
    {...(isInvalid ? { "aria-invalid": true } : {})}
    onKeyDown={event => {
      onKeyDown?.(event)
      blurOnEscape(event)
    }}
    {...props}
  />
)

TextInput.displayName = "ASD14TextInput"

export { TextInput }
export type { TextInputProps, TextInputSize }
