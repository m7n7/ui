import { Input as BaseInput } from "@base-ui/react/input"
import type { FC } from "react"

import css from "./input.module.css"
import { cn } from "../../utils/cn.js"

/**
 * The props of a native `input`. `onChange` gets the native event
 */
type InputProps = Omit<
  BaseInput.Props,
  "className" | "render" | "onValueChange"
> & {
  className?: string
}

/**
 * Text input on a fill, 2 rows high: one line of text with half a row above
 * and below. Name it with a `Label`, or with `aria-label`. `aria-invalid`
 * turns its edge red.
 *
 * @example
 * <Label htmlFor="class-name">Name</Label>
 * <Input id="class-name" placeholder="Person" />
 */
const Input: FC<InputProps> = ({ className, ...props }) => (
  <BaseInput className={cn(css["base"], className)} {...props} />
)

Input.displayName = "ASD14Input"

export { Input }
export type { InputProps }
