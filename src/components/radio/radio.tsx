/* eslint-disable react/boolean-prop-naming --
   The props copy the names of a native radio, as Base UI does */

import { Fieldset } from "@base-ui/react/fieldset"
import { Radio as BaseRadio } from "@base-ui/react/radio"
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group"
import type { FC, ReactNode, Ref } from "react"

import css from "./radio.module.css"
import { cn } from "../../utils/cn.js"

type RadioProps = {
  /** Visible name of the option, one column right of the mark. Screen readers read it too */
  children: ReactNode
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
  /** The value `RadioGroup` takes when the user picks this option */
  value: string
  /**
   * Whether the user cannot pick the option
   *
   * @default false
   */
  disabled?: boolean
  /** The option's mark, eg. to focus it */
  ref?: Ref<HTMLSpanElement>
}

/**
 * Option of a `RadioGroup`, with its label. Its mark is 3 glyphs, `( )`, and
 * picked, `(•)`. Base UI owns the keys, the focus and the ARIA.
 *
 * @example
 * <Radio value="one">One</Radio>
 */
const Radio: FC<RadioProps> = ({
  children,
  className,
  value,
  disabled,
  ref,
}) => (
  <label className={cn(css["base"], className)}>
    <BaseRadio.Root
      ref={ref}
      className={css["mark"]}
      value={value}
      disabled={disabled}>
      {/* Base UI renders the indicator only when the option is picked */}
      <BaseRadio.Indicator className={css["indicator"]} />
    </BaseRadio.Root>
    {children}
  </label>
)

Radio.displayName = "ASD14Radio"

type RadioGroupProps = {
  /** The `Radio` options, one per row */
  children: ReactNode
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
  /** Visible name of the group, one row above the options. Screen readers read it too */
  label: string
  /**
   * The value of the picked option, `undefined` for none. Pass it with
   * `onChange`. Leave the key out, and the group keeps its own state
   */
  value?: string
  /** The value of the option picked at first, when the group keeps its own state */
  defaultValue?: string
  /** RadioGroup calls it with the option's value when the user picks it */
  onChange?: (value: string) => void
  /** Identifies the value when a form submits it */
  name?: string
  /**
   * Whether the user cannot pick any option
   *
   * @default false
   */
  disabled?: boolean
}

/**
 * Group of `Radio` options, one per row, under its name. The user picks one.
 * The arrow keys move between the options. Pass `value` and `onChange` to
 * hold the state, or `defaultValue` to let the group hold it.
 *
 * @example
 * <RadioGroup label="Cardinality" value={cardinality} onChange={setCardinality}>
 *   <Radio value="one">One</Radio>
 *   <Radio value="many">Many</Radio>
 * </RadioGroup>
 *
 * @example
 * <RadioGroup label="Cardinality" defaultValue="one">
 *   <Radio value="one">One</Radio>
 *   <Radio value="many">Many</Radio>
 * </RadioGroup>
 */
const RadioGroup: FC<RadioGroupProps> = props => {
  const {
    children,
    className,
    label,
    value,
    defaultValue,
    onChange,
    name,
    disabled: isDisabled,
  } = props
  // A `value` key, even `undefined`, holds the state: Base UI does not pick an
  // option for `null`, and keeps its own state for `undefined`
  const isControlled = "value" in props

  return (
    // The fieldset's legend names the group, as Base UI's docs compose them
    <Fieldset.Root
      className={cn(css["group"], className)}
      disabled={isDisabled}
      render={
        <BaseRadioGroup
          value={isControlled ? (value ?? null) : undefined}
          defaultValue={defaultValue}
          onValueChange={nextValue => {
            if (typeof nextValue === "string") {
              onChange?.(nextValue)
            }
          }}
          name={name}
          disabled={isDisabled}
        />
      }>
      <Fieldset.Legend className={css["legend"]}>{label}</Fieldset.Legend>
      {children}
    </Fieldset.Root>
  )
}

RadioGroup.displayName = "ASD14RadioGroup"

export { Radio, RadioGroup }
export type { RadioProps, RadioGroupProps }
