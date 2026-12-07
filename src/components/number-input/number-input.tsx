import { NumberField } from "@base-ui/react/number-field"
import type { FC } from "react"

import { NUMBER_INPUT_LABELS } from "./labels.js"
import type { NumberInputLabels } from "./labels.js"
import css from "./number-input.module.css"
import { blurOnEscape } from "../../utils/blur-on-escape.js"
import { cn } from "../../utils/cn.js"
import { DashIcon, PlusIcon } from "../icon/index.js"
import type { TextInputProps } from "../text-input/text-input.js"

type NumberInputProps = Pick<
  TextInputProps,
  "size" | "isInvalid" | "disabled" | "readOnly" | "placeholder"
> & {
  /**
   * The name of the field, for screen readers. Leave it out inside a `Field`,
   * whose label names the field
   */
  "aria-label"?: string
  /** Classes on the root element, eg. a utility like `stack-2` */
  "className"?: string
  /**
   * The number, or `undefined` while the field is empty. Pass it with
   * `onChange`. A `value` key, even with `undefined`, makes the field
   * controlled
   */
  "value"?: number | undefined
  /**
   * The number at first, when the field keeps its own state. Leave it out for
   * an empty field
   */
  "defaultValue"?: number
  /**
   * NumberInput calls it with the new number when the user types, presses a
   * key or a button, or `undefined` when the user empties the field
   */
  "onChange"?: (value: number | undefined) => void
  /** The smallest number a step or a typed number can reach */
  "min"?: number
  /** The largest number a step or a typed number can reach */
  "max"?: number
  /**
   * The distance a button or ArrowUp and ArrowDown move the number. Shift moves
   * it 10 steps
   *
   * @default 1
   */
  "step"?: number
  /** Identifies the field when a form is submitted */
  "name"?: string
  /**
   * The strings NumberInput renders. Useful for i18n and screen readers. A key
   * left out uses its English default, from `NUMBER_INPUT_LABELS`
   */
  "labels"?: Partial<NumberInputLabels>
}

/**
 * A number field in the look of `TextInput`, with a button for one step down
 * at its start and one for a step up at its end. The browser's
 * spinner does not show. It fills the width of its parent, in whole columns.
 * Base UI owns the keys, the focus and the ARIA: ArrowUp and ArrowDown move
 * the number by a step, Shift by 10 steps.
 *
 * @example
 * <NumberInput
 *   aria-label="Zoom step"
 *   min={0.1}
 *   max={0.5}
 *   step={0.1}
 *   value={zoomStep}
 *   onChange={setZoomStep}
 * />
 */
const NumberInput: FC<NumberInputProps> = ({
  "aria-label": ariaLabel,
  className,
  defaultValue,
  onChange,
  min,
  max,
  step = 1,
  size = "md",
  isInvalid = false,
  disabled,
  readOnly,
  placeholder,
  name,
  labels,
  ...controlled
}) => {
  const { increment, decrement } = { ...NUMBER_INPUT_LABELS, ...labels }

  return (
    <NumberField.Root
      className={cn(css["base"], css[`size-${size}`], className)}
      {...("value" in controlled
        ? { value: controlled.value ?? null }
        : { defaultValue })}
      onValueChange={next => {
        onChange?.(next ?? undefined)
      }}
      min={min}
      max={max}
      step={step}
      largeStep={10 * step}
      disabled={disabled}
      readOnly={readOnly}
      name={name}>
      <NumberField.Group className={css["group"]}>
        <NumberField.Decrement
          className={css["decrement"]}
          aria-label={decrement}>
          <DashIcon />
        </NumberField.Decrement>
        <NumberField.Input
          className={css["input"]}
          aria-label={ariaLabel}
          placeholder={placeholder}
          {...(isInvalid ? { "aria-invalid": true } : {})}
          onKeyDown={blurOnEscape}
        />
        <NumberField.Increment
          className={css["increment"]}
          aria-label={increment}>
          <PlusIcon />
        </NumberField.Increment>
      </NumberField.Group>
    </NumberField.Root>
  )
}

NumberInput.displayName = "ASD14NumberInput"

export { NumberInput }
export type { NumberInputProps }
