import { Form as BaseForm } from "@base-ui/react/form"
import { useMemo } from "react"
import type { FC } from "react"

import css from "./form.module.css"
import { cn } from "../../utils/cn.js"
import { FieldLayoutContext } from "../field/context.js"
import type { FieldOrientation, FieldSize } from "../field/context.js"

/**
 * The props of Base UI's Form, but `errors` and `actionsRef`: each Field takes
 * its own `error` from the app, and the app needs no handle into the form
 */
type FormProps = Omit<
  BaseForm.Props,
  "className" | "render" | "errors" | "actionsRef"
> & {
  /**
   * `vertical` puts each Field's label above its control. `horizontal` puts
   * it left of the control, in one column as wide as the longest label of
   * every group. A form under 48 columns wide stacks its Fields as `vertical`
   * does
   *
   * @default "vertical"
   */
  orientation?: FieldOrientation
  /**
   * The height of each Field's control, so a horizontal Field centers its
   * label in the control's first rows. A group's or a Field's own `size`
   * overrides it
   *
   * @default "md"
   */
  size?: FieldSize
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
}

/**
 * A native `<form>` of FieldGroups, Fields and the FormActions that end it,
 * one row apart. It sets their orientation once, so in a horizontal form the
 * labels of every group share one column.
 *
 * `onFormSubmit` gets the values by each control's `name`, with the page
 * reload already prevented.
 *
 * @example
 * import { Button, Field, FieldGroup, Form, FormActions, TextInput } from "@asd14/ui"
 *
 * <Form orientation="horizontal" onFormSubmit={handleSubmit}>
 *   <FieldGroup legend="Profile">
 *     <Field label="Name">
 *       <TextInput name="name" value={name} onChange={handleNameChange} />
 *     </Field>
 *   </FieldGroup>
 *   <FormActions>
 *     <Button type="submit">Save</Button>
 *   </FormActions>
 * </Form>
 *
 * @see {@link FieldGroup} for a set of Fields that belong together
 * @see {@link FormActions} for the row of buttons that ends the form
 */
const Form: FC<FormProps> = ({
  orientation = "vertical",
  size = "md",
  className,
  children,
  ...props
}) => {
  const layout = useMemo(() => ({ orientation, size }), [orientation, size])

  return (
    <BaseForm className={cn(css["base"], className)} {...props}>
      <div
        className={cn(
          css["grid"],
          orientation === "horizontal" && css["horizontal"]
        )}>
        <FieldLayoutContext value={layout}>{children}</FieldLayoutContext>
      </div>
    </BaseForm>
  )
}

Form.displayName = "ASD14Form"

export { Form }
export type { FormProps }
