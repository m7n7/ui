/* eslint-disable react/boolean-prop-naming --
   The props copy the names of a native radio, as Base UI does */

import { Fieldset } from "@base-ui/react/fieldset"
import { Radio as BaseRadio } from "@base-ui/react/radio"
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group"
import type { FC, ReactNode } from "react"

import css from "./radio.module.css"
import { cn } from "../../utils/cn.js"

type RadioProps = {
  /** Visible name of the option, one column right of the mark. Screen readers read it too */
  children: ReactNode
  className?: string
  /** The value `RadioGroup` takes when the user picks this option */
  value: string
  /**
   * Whether the user cannot pick the option
   *
   * @default false
   */
  disabled?: boolean
}

/**
 * Option of a `RadioGroup`, with its label. Its mark is 3 glyphs, `( )`, and
 * picked, `(•)`. Base UI owns the keys, the focus and the ARIA.
 *
 * @example
 * <Radio value="one">One</Radio>
 */
const Radio: FC<RadioProps> = ({ children, className, value, disabled }) => (
  <label className={cn(css["base"], className)}>
    <BaseRadio.Root className={css["mark"]} value={value} disabled={disabled}>
      {/* Gohu's `(`, `•` and `)`, one pixel per unit. Base UI renders the
          indicator only when the option is picked */}
      <svg
        className={css["drawing"]}
        viewBox="0 0 24 16"
        shapeRendering="crispEdges"
        aria-hidden={true}>
        <path d="M4 2h1v1h-1zM3 3h1v1h-1zM2 4h1v2h-1zM1 6h1v4h-1zM2 10h1v2h-1zM3 12h1v1h-1zM4 13h1v1h-1z" />
        <BaseRadio.Indicator
          className={css["indicator"]}
          render={<path d="M11 6h2v1h-2zM10 7h4v2h-4zM11 9h2v1h-2z" />}
        />
        <path d="M18 2h1v1h-1zM19 3h1v1h-1zM20 4h1v2h-1zM21 6h1v4h-1zM20 10h1v2h-1zM19 12h1v1h-1zM18 13h1v1h-1z" />
      </svg>
    </BaseRadio.Root>
    {children}
  </label>
)

Radio.displayName = "ASD14Radio"

type RadioGroupProps = {
  /** The `Radio` options, one per row */
  children: ReactNode
  className?: string
  /** Visible name of the group, one row above the options. Screen readers read it too */
  label: string
  /** The value of the picked option. `undefined` picks none */
  value: string | undefined
  /** RadioGroup calls it with the option's value when the user picks it */
  onChange: (value: string) => void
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
 * The arrow keys move between the options.
 *
 * @example
 * <RadioGroup label="Cardinality" value={cardinality} onChange={setCardinality}>
 *   <Radio value="one">One</Radio>
 *   <Radio value="many">Many</Radio>
 * </RadioGroup>
 */
const RadioGroup: FC<RadioGroupProps> = ({
  children,
  className,
  label,
  value,
  onChange,
  name,
  disabled,
}) => (
  // The fieldset's legend names the group, as Base UI's docs compose them
  <Fieldset.Root
    className={cn(css["group"], className)}
    disabled={disabled}
    render={
      <BaseRadioGroup
        // Base UI keeps its own state for an `undefined` value, and picks
        // none for `null`
        value={value ?? null}
        onValueChange={nextValue => {
          if (nextValue !== null) {
            onChange(nextValue)
          }
        }}
        name={name}
        disabled={disabled}
      />
    }>
    <Fieldset.Legend className={css["legend"]}>{label}</Fieldset.Legend>
    {children}
  </Fieldset.Root>
)

RadioGroup.displayName = "ASD14RadioGroup"

export { Radio, RadioGroup }
export type { RadioProps, RadioGroupProps }
