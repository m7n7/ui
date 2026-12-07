import type { FC, ReactNode } from "react"

import { FieldGroupContext } from "./context.js"
import type { FieldOrientation } from "./context.js"
import css from "./field-group.module.css"
import { cn } from "../../utils/cn.js"

type FieldGroupProps = {
  /**
   * `vertical` puts each Field's label above its control. `horizontal` puts
   * it left of the control, in a column as wide as the longest label. A
   * group under 48 columns wide stacks its Fields as `vertical` does
   *
   * @default "vertical"
   */
  orientation?: FieldOrientation
  /**
   * The Fields, and any other row, eg. a `Checkbox` or the buttons. In a
   * `horizontal` group, a row that is not a Field sits in the controls'
   * column
   */
  children: ReactNode
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
}

/**
 * A column of Fields, one row apart, that sets their orientation once. A
 * Field's own `orientation` overrides it.
 *
 * @example
 * <FieldGroup orientation="horizontal">
 *   <Field label="Email">
 *     <EmailInput name="email" />
 *   </Field>
 *   <Field label="Password" description="At least 6 characters">
 *     <PasswordInput name="password" />
 *   </Field>
 *   <Checkbox>Remember me</Checkbox>
 * </FieldGroup>
 */
const FieldGroup: FC<FieldGroupProps> = ({
  orientation = "vertical",
  children,
  className,
}) => (
  <div className={cn(css["base"], className)}>
    <div
      className={cn(
        css["grid"],
        orientation === "horizontal" && css["horizontal"]
      )}>
      <FieldGroupContext value={orientation}>{children}</FieldGroupContext>
    </div>
  </div>
)

FieldGroup.displayName = "ASD14FieldGroup"

export { FieldGroup }
export type { FieldGroupProps }
