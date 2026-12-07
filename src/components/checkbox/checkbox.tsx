/* eslint-disable react/boolean-prop-naming --
   `disabled` is the native name */

import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox"
import { CheckboxGroup as BaseCheckboxGroup } from "@base-ui/react/checkbox-group"
import { Fieldset } from "@base-ui/react/fieldset"
import type { FC, ReactNode, Ref } from "react"

import css from "./checkbox.module.css"
import { cn } from "../../utils/cn.js"

type CheckboxProps = {
  /** Visible name of the checkbox, one column right of the mark. Screen readers read it too */
  children: ReactNode
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
  /** Whether the box is checked. Pass it with `onChange` */
  isChecked?: boolean
  /**
   * Whether the box starts checked, when the checkbox keeps its own state
   *
   * @default false
   */
  defaultIsChecked?: boolean
  /** Checkbox calls it with the new state when the user checks or unchecks the box */
  onChange?: (isChecked: boolean) => void
  /**
   * The value a `CheckboxGroup` holds while the box is checked. Inside a group,
   * the group holds the state, so leave out `isChecked` and `onChange`
   */
  value?: string
  /** Identifies the value when a form submits it */
  name?: string
  /**
   * Whether the form needs the box checked before it submits
   *
   * @default false
   */
  required?: boolean
  /**
   * Whether the user cannot check or uncheck the box
   *
   * @default false
   */
  disabled?: boolean
  /** The box, eg. to focus it */
  ref?: Ref<HTMLSpanElement>
}

/**
 * Mark of 3 glyphs, `[ ]`, and checked, `[■]`, with its label. Base UI owns
 * the keys, the focus and the ARIA. Pass `isChecked` and `onChange` to hold
 * the state, or `defaultIsChecked` to let the checkbox hold it.
 *
 * @example
 * <Checkbox isChecked={isGridOn} onChange={setGridOn}>
 *   Grid
 * </Checkbox>
 *
 * @example
 * <Checkbox defaultIsChecked={true}>Grid</Checkbox>
 *
 * @see {@link Switch} for a setting that applies at once
 */
const Checkbox: FC<CheckboxProps> = ({
  children,
  className,
  isChecked,
  defaultIsChecked,
  onChange,
  value,
  name,
  required,
  disabled,
  ref,
}) => (
  <label className={cn(css["base"], className)}>
    <BaseCheckbox.Root
      ref={ref}
      className={css["box"]}
      checked={isChecked}
      defaultChecked={defaultIsChecked}
      onCheckedChange={onChange}
      value={value}
      name={name}
      required={required}
      disabled={disabled}>
      {/* Base UI renders the indicator only when the box is checked */}
      <BaseCheckbox.Indicator className={css["indicator"]} />
    </BaseCheckbox.Root>
    {children}
  </label>
)

Checkbox.displayName = "ASD14Checkbox"

type CheckboxGroupProps = {
  /** The `Checkbox` options, one per row, each with a `value` */
  children: ReactNode
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
  /** Visible name of the group, one row above the options. Screen readers read it too */
  label: string
  /** The values of the checked options. Pass it with `onChange` */
  value?: string[]
  /**
   * The values of the options checked at first, when the group keeps its own
   * state
   *
   * @default []
   */
  defaultValue?: string[]
  /** CheckboxGroup calls it with the values of the checked options when the user checks or unchecks one */
  onChange?: (value: string[]) => void
  /**
   * Whether the user cannot check or uncheck any option
   *
   * @default false
   */
  disabled?: boolean
}

/**
 * Group of `Checkbox` options, one per row, under its name. The user checks
 * any number of them. Pass `value` and `onChange` to hold the state, or
 * `defaultValue` to let the group hold it.
 *
 * @example
 * <CheckboxGroup label="Show" value={layers} onChange={setLayers}>
 *   <Checkbox value="grid">Grid</Checkbox>
 *   <Checkbox value="baseline">Baseline</Checkbox>
 * </CheckboxGroup>
 */
const CheckboxGroup: FC<CheckboxGroupProps> = ({
  children,
  className,
  label,
  value,
  defaultValue,
  onChange,
  disabled,
}) => (
  // The fieldset's legend names the group, as Base UI's docs compose them
  <Fieldset.Root
    className={cn(css["group"], className)}
    disabled={disabled}
    render={
      <BaseCheckboxGroup
        value={value}
        defaultValue={defaultValue}
        onValueChange={onChange}
        disabled={disabled}
      />
    }>
    <Fieldset.Legend className={css["legend"]}>{label}</Fieldset.Legend>
    {children}
  </Fieldset.Root>
)

CheckboxGroup.displayName = "ASD14CheckboxGroup"

export { Checkbox, CheckboxGroup }
export type { CheckboxProps, CheckboxGroupProps }
