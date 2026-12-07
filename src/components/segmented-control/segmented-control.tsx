/* eslint-disable react/forbid-dom-props --
   The thumb's place follows the picked option, known at render */

import { useCallback, useId } from "react"
import type { ChangeEvent, ReactNode } from "react"

import css from "./segmented-control.module.css"
import { cn } from "../../utils/cn.js"
import { Tooltip } from "../tooltip/tooltip.js"

type SegmentedControlOption<T extends string> = {
  value: T
  /** Name of the option for screen readers, and its tooltip when it shows an icon */
  label: string
  /** The control shows it in place of the label, eg. an icon */
  icon?: ReactNode
}

type SegmentedControlProps<T extends string> = {
  /** Name of the control for screen readers */
  "aria-label": string
  /** The options, in order, 2 or more */
  "options": readonly SegmentedControlOption<T>[]
  /** The value of the picked option, `undefined` for none */
  "value": T | undefined
  /** SegmentedControl calls it with the option's value when the user picks it */
  "onChange": (value: T) => void
  /**
   * The height, as Button's sizes: 1, 2 or 3 rows
   *
   * @default "md"
   */
  "size"?: "sm" | "md" | "lg"
  /** Identifies the value when a form submits it */
  "name"?: string
  /** Classes on the root element, eg. a utility like `stack-2` */
  "className"?: string
}

/**
 * A generic component, so `FC<Props>` cannot type it. `T` flows from
 * `options` to `value` and `onChange`, so the caller needs no cast
 */
type SegmentedControlUI = {
  <T extends string>(props: SegmentedControlProps<T>): ReactNode
  displayName?: string
}

/**
 * Row of segments, one per option, and a thumb that slides to the picked one.
 * Each segment is a native radio, so the arrow keys move between them.
 *
 * @example
 * <SegmentedControl
 *   aria-label="Text size"
 *   options={[
 *     { value: "sm", label: "Small", icon: "S" },
 *     { value: "md", label: "Medium", icon: "M" },
 *     { value: "lg", label: "Large", icon: "L" },
 *   ]}
 *   value={size}
 *   onChange={setSize}
 * />
 */
const SegmentedControl: SegmentedControlUI = ({
  "aria-label": ariaLabel,
  options,
  value,
  onChange,
  size = "md",
  name,
  className,
}) => {
  const pickedIndex = options.findIndex(option => option.value === value)
  const generatedName = useId()
  // The option of the radio the user picked, so `onChange` gets its value as
  // `T`, not the input's `string`
  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const option = options.find(
        item => item.value === event.currentTarget.value
      )

      if (option) {
        onChange(option.value)
      }
    },
    [options, onChange]
  )

  return (
    <div
      className={cn(css["base"], css[`size-${size}`], className)}
      role="radiogroup"
      aria-label={ariaLabel}>
      {pickedIndex === -1 ? undefined : (
        // One segment wide, so a step of 100% moves it one segment
        <span
          className={css["thumb"]}
          style={{ translate: `${pickedIndex * 100}% 0` }}
          aria-hidden="true"
        />
      )}
      {options.map(option => {
        const radio = (
          <input
            className={css["input"]}
            type="radio"
            name={name ?? generatedName}
            value={option.value}
            checked={option.value === value}
            aria-label={option.label}
            onChange={handleChange}
          />
        )

        // An icon hides the label, so a tooltip shows it. It wraps the radio,
        // which covers the segment and takes the focus
        return (
          <label key={option.value} className={css["option"]}>
            {option.icon === undefined ? (
              radio
            ) : (
              <Tooltip content={option.label}>{radio}</Tooltip>
            )}
            <span aria-hidden="true">{option.icon ?? option.label}</span>
          </label>
        )
      })}
    </div>
  )
}

SegmentedControl.displayName = "MTNTSegmentedControl"

export { SegmentedControl }
export type { SegmentedControlOption, SegmentedControlProps }
