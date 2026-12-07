import { Field as BaseField } from "@base-ui/react/field"
import { useContext } from "react"
import type { FC, ReactNode } from "react"

import { FieldLayoutContext } from "./context.js"
import type { FieldOrientation, FieldSize } from "./context.js"
import css from "./field.module.css"
import { cn } from "../../utils/cn.js"

type FieldProps = {
  /**
   * Visible name of the control: one row above it, or left of it in a
   * `horizontal` Field. Screen readers read it too
   */
  label: ReactNode
  /** The control, eg. a `TextInput`, a `NumberInput` or a `Combobox` */
  children: ReactNode
  /** Tells what to type, on the row under the control */
  description?: ReactNode
  /**
   * Tells what is wrong with the value, and how to fix it, on the row under
   * the control. It takes the description's row, so the description does not
   * render. It marks the control `aria-invalid`, and screen readers read it
   * after the name
   */
  error?: string
  /**
   * `vertical` puts the name above the control, `horizontal` left of it. A
   * `Form` or a `FieldGroup` sets it for each Field inside
   *
   * @default "vertical", or the orientation of the `Form` or `FieldGroup` around it
   */
  orientation?: FieldOrientation
  /**
   * The height of the control, as its own `size`, so a `horizontal` Field
   * centers its label in the control's first rows. The label stays there when
   * the control grows, eg. an EditableText that shows a warning
   *
   * @default "md", or the size of the `Form` or `FieldGroup` around it
   */
  size?: FieldSize
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
}

/**
 * A form control with its name, and its description or its error under it,
 * with no row between. An error replaces the description, so write each
 * error to say how to fix the value, eg. "Type at least 6 characters", not
 * "Too short". Base UI links them: the name labels the control, and the
 * description or the error describes it, so the control does not take an `id`
 * or an `aria-describedby` of its own.
 *
 * @example
 * <Field label="Email" error="Type an email, eg. ada@example.com">
 *   <EmailInput name="email" />
 * </Field>
 */
const Field: FC<FieldProps> = ({
  label,
  children,
  description,
  error,
  orientation,
  size,
  className,
}) => {
  const group = useContext(FieldLayoutContext)
  const resolvedOrientation = orientation ?? group?.orientation ?? "vertical"
  const resolvedSize = size ?? group?.size ?? "md"
  const isHorizontal = resolvedOrientation === "horizontal"

  return (
    <BaseField.Root
      className={cn(
        // The name, the control, then the description or the error, one under
        // the other, with no row between
        "grid",
        isHorizontal && css["horizontal"],
        isHorizontal && css[`size-${resolvedSize}`],
        isHorizontal && group?.orientation === "horizontal" && css["in-group"],
        className
      )}
      invalid={error !== undefined}>
      <BaseField.Label className={css["label"]}>{label}</BaseField.Label>
      {children}
      {error === undefined ? (
        description !== undefined && (
          <BaseField.Description className={css["description"]}>
            {description}
          </BaseField.Description>
        )
      ) : (
        <BaseField.Error className={css["error"]} match={true}>
          {error}
        </BaseField.Error>
      )}
    </BaseField.Root>
  )
}

Field.displayName = "ASD14Field"

export { Field }
export type { FieldOrientation, FieldProps, FieldSize }
