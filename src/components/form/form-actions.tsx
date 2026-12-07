import type { FC, ReactNode } from "react"

import css from "./form-actions.module.css"
import { cn } from "../../utils/cn.js"

type FormActionsProps = {
  /**
   * The buttons, the primary first, eg. Save, then Cancel, then the quietest,
   * eg. a `link` Reset
   */
  children: ReactNode
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
}

/**
 * The row of buttons that ends a form, with one empty column between a
 * button's shadow and the next button. In a horizontal
 * Form it sits in the controls' column, under the last control.
 *
 * Keep an action on the whole record, eg. "Delete account", out of this row,
 * in a section of its own, so nobody presses it on the way to Save.
 *
 * @example
 * import { Button, FormActions } from "@asd14/ui"
 *
 * <FormActions>
 *   <Button type="submit">Save</Button>
 *   <Button variant="secondary" onClick={handleCancel}>Cancel</Button>
 * </FormActions>
 *
 * @see {@link Form} for the form it ends
 */
const FormActions: FC<FormActionsProps> = ({ children, className }) => (
  <div className={cn(css["base"], className)}>{children}</div>
)

FormActions.displayName = "ASD14FormActions"

export { FormActions }
export type { FormActionsProps }
