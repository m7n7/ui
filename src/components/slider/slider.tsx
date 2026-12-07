/* eslint-disable react/boolean-prop-naming --
   `disabled` is the native name */

import { Slider as BaseSlider } from "@base-ui/react/slider"
import { useCallback } from "react"
import type { FC } from "react"

import css from "./slider.module.css"
import { cn } from "../../utils/cn.js"

type SliderProps = {
  /**
   * The name of the slider, for screen readers. Leave it out inside a `Field`,
   * whose label names the slider
   */
  "aria-label"?: string
  /** Classes on the root element, eg. a utility like `stack-2` */
  "className"?: string
  /** The number */
  "value": number
  /** Slider calls it with each new number, while the user drags or presses a key */
  "onChange": (value: number) => void
  /**
   * The number at the left end
   *
   * @default 0
   */
  "min"?: number
  /**
   * The number at the right end
   *
   * @default 100
   */
  "max"?: number
  /**
   * The distance between two numbers the slider can take
   *
   * @default 1
   */
  "step"?: number
  /**
   * Whether the user cannot move it
   *
   * @default false
   */
  "disabled"?: boolean
}

/**
 * A slider that picks a number in a range, by a step. A block 1 column wide
 * slides along a line, and the line up to it takes the accent. It fills the
 * width of its parent. Base UI owns the keys, the focus and the ARIA.
 *
 * @example
 * <Slider
 *   aria-label="Zoom step"
 *   min={0.1}
 *   max={0.5}
 *   step={0.1}
 *   value={zoomStep}
 *   onChange={setZoomStep}
 * />
 */
const Slider: FC<SliderProps> = ({
  "aria-label": ariaLabel,
  className,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  disabled,
}) => {
  const handleValueChange = useCallback(
    (next: number | readonly number[]) => {
      onChange(typeof next === "number" ? next : (next[0] ?? min))
    },
    [onChange, min]
  )

  return (
    <BaseSlider.Root
      className={cn(css["base"], className)}
      value={value}
      onValueChange={handleValueChange}
      min={min}
      max={max}
      step={step}
      disabled={disabled}
      thumbAlignment="edge">
      <BaseSlider.Control className={css["control"]}>
        <BaseSlider.Track className={css["track"]}>
          <BaseSlider.Indicator className={css["indicator"]} />
          <BaseSlider.Thumb className={css["thumb"]} aria-label={ariaLabel} />
        </BaseSlider.Track>
      </BaseSlider.Control>
    </BaseSlider.Root>
  )
}

Slider.displayName = "ASD14Slider"

export { Slider }
export type { SliderProps }
