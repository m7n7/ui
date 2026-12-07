import { useContext, useId, useMemo } from "react"
import type { FC, ReactNode } from "react"

import css from "./field-group.module.css"
import { cn } from "../../utils/cn.js"
import { FieldLayoutContext } from "../field/context.js"
import type { FieldOrientation, FieldSize } from "../field/context.js"

type FieldGroupProps = {
  /**
   * The group's title, on the row above its Fields. With it, the group is a
   * `role="group"` that screen readers announce by the title. Without it, the
   * group only lays its Fields out
   */
  legend?: ReactNode
  /**
   * `vertical` puts each Field's label above its control. `horizontal` puts
   * it left of the control, in a column as wide as the longest label. A
   * group under 48 columns wide stacks its Fields as `vertical` does
   *
   * @default "vertical", or the orientation of the `Form` around it
   */
  orientation?: FieldOrientation
  /**
   * The height of each Field's control, so a horizontal Field centers its
   * label in the control's first rows. A Field's own `size` overrides it
   *
   * @default "md", or the size of the `Form` around it
   */
  size?: FieldSize
  /**
   * The Fields, and any other row, eg. a `Checkbox`. In a `horizontal` group,
   * a row that is not a Field sits in the controls' column
   */
  children: ReactNode
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
}

/**
 * A set of Fields that belong together, one row apart, eg. the address of a
 * profile. It sets their orientation once, and a `legend` names the set.
 *
 * In a horizontal `Form`, the group takes the form's 2 columns, so the labels
 * of every group share one width. A `<fieldset>` cannot take them, so a group
 * with a legend is a `role="group"` named by it, as a `<fieldset>` is.
 *
 * @example
 * import { Field, FieldGroup, TextInput } from "@asd14/ui"
 *
 * <FieldGroup legend="Address" orientation="horizontal">
 *   <Field label="Street">
 *     <TextInput name="street" value={street} onChange={handleStreetChange} />
 *   </Field>
 *   <Field label="City">
 *     <TextInput name="city" value={city} onChange={handleCityChange} />
 *   </Field>
 * </FieldGroup>
 *
 * @see {@link Form} for a form of several groups and its buttons
 */
const FieldGroup: FC<FieldGroupProps> = ({
  legend,
  orientation,
  size,
  children,
  className,
}) => {
  const parent = useContext(FieldLayoutContext)
  const legendId = useId()
  const resolvedOrientation = orientation ?? parent?.orientation ?? "vertical"
  const resolvedSize = size ?? parent?.size ?? "md"
  const layout = useMemo(
    () => ({ orientation: resolvedOrientation, size: resolvedSize }),
    [resolvedOrientation, resolvedSize]
  )
  const isHorizontal = resolvedOrientation === "horizontal"
  // A horizontal group in a horizontal form takes the form's columns. Alone,
  // it is a grid of its own, in a container its Fields query for its width
  const isInForm = isHorizontal && parent?.orientation === "horizontal"

  const group = (
    <div
      className={cn(
        css["grid"],
        isHorizontal && css["horizontal"],
        isInForm && css["in-form"],
        isInForm && className
      )}
      {...(legend === undefined
        ? {}
        : { "role": "group", "aria-labelledby": legendId })}>
      {legend !== undefined && (
        // eslint-disable-next-line react/forbid-dom-props -- the group's name, which aria-labelledby points to
        <div id={legendId} className={css["legend"]}>
          {legend}
        </div>
      )}
      <FieldLayoutContext value={layout}>{children}</FieldLayoutContext>
    </div>
  )

  return isInForm ? (
    group
  ) : (
    <div className={cn(css["base"], className)}>{group}</div>
  )
}

FieldGroup.displayName = "ASD14FieldGroup"

export { FieldGroup }
export type { FieldGroupProps }
