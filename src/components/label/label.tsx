import type { FC, ReactNode } from "react"

import css from "./label.module.css"
import { cn } from "../../utils/cn.js"

type LabelProps = {
  /** Visible name of the control. Screen readers read it too */
  children: ReactNode
  className?: string
  /** The `id` of the control it names, eg. an `Input` */
  htmlFor?: string
}

/**
 * Name of a form control, one row above it. `htmlFor` links it to the
 * control's `id`, so a click on the name focuses the control.
 *
 * It renders a native `label`: Base UI's `Field.Label` throws outside a
 * `Field.Root`.
 *
 * @example
 * <Label htmlFor="class-name">Name</Label>
 * <Input id="class-name" />
 */
const Label: FC<LabelProps> = ({ children, className, htmlFor }) => (
  <label className={cn(css["base"], className)} htmlFor={htmlFor}>
    {children}
  </label>
)

Label.displayName = "ASD14Label"

export { Label }
export type { LabelProps }
