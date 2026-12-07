/* eslint-disable react/forbid-dom-props --
   The thumb's place follows the picked option, known at render */

import { useId } from "react"
import type { ReactNode } from "react"

import css from "./segmented-control.module.css"
import { useControlledState } from "../../hooks/controlled-state/controlled-state.js"
import { cn } from "../../utils/cn.js"

type SegmentedControlOption<T extends string> = {
  value: T
  /** Name of the option for screen readers and the hover title */
  label: string
  /** The control shows it in place of the label, eg. an icon */
  icon?: ReactNode
}

type SegmentedControlProps<T extends string> = {
  /** Name of the control for screen readers */
  "aria-label": string
  /** The options, in order, 2 or more */
  "options": readonly SegmentedControlOption<T>[]
  /**
   * The value of the picked option. Pass it with `onChange`. Leave the key
   * out, and the control keeps its own state
   */
  "value"?: T
  /** The value of the option picked at first, when the control keeps its own state */
  "defaultValue"?: T
  /** SegmentedControl calls it with the option's value when the user picks it */
  "onChange"?: (value: T) => void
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
const SegmentedControl: SegmentedControlUI = props => {
  const {
    "aria-label": ariaLabel,
    options,
    value,
    defaultValue,
    onChange,
    size = "md",
    name,
    className,
  } = props
  // A `value` key, even `undefined`, holds the state in the parent. The
  // handler calls `onChange`, which never gets `undefined`
  const [pickedValue, setPickedValue] = useControlledState(value, {
    isControlled: "value" in props,
    defaultValue,
  })
  const pickedIndex = options.findIndex(option => option.value === pickedValue)
  const generatedName = useId()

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
      {options.map(option => (
        <label
          key={option.value}
          className={css["option"]}
          title={option.label}>
          <input
            className={css["input"]}
            type="radio"
            name={name ?? generatedName}
            value={option.value}
            checked={option.value === pickedValue}
            aria-label={option.label}
            onChange={() => {
              setPickedValue(option.value)
              onChange?.(option.value)
            }}
          />
          <span aria-hidden="true">{option.icon ?? option.label}</span>
        </label>
      ))}
    </div>
  )
}

SegmentedControl.displayName = "ASD14SegmentedControl"

export { SegmentedControl }
export type { SegmentedControlOption, SegmentedControlProps }
