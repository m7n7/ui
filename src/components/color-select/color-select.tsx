/* eslint-disable react/forbid-dom-props --
   The count of columns comes from a prop, known only at render */

import { Radio as BaseRadio } from "@base-ui/react/radio"
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group"
import { useState } from "react"
import type { FC } from "react"

import css from "./color-select.module.css"
import { cn } from "../../utils/cn.js"
import type { CssVariableStyle } from "../../utils/css-variable-style.js"
import { Box } from "../box/box.js"
import { Popover } from "../popover/popover.js"
import { Swatch } from "../swatch/swatch.js"

type ColorOption = {
  /** Any CSS color, eg. `var(--asd14-dark-red)` */
  color: string
  /** The name of the color, in the button and for screen readers */
  label: string
}

type ColorSelectProps = {
  /** Names the select for screen readers, eg. the label beside it */
  "aria-label": string
  /** The colors to pick from, in rows of `columns` */
  "options": readonly ColorOption[]
  /** The picked color, one of the options' `color` */
  "value": string
  /** ColorSelect calls it with each color picked: a click, or an arrow key */
  "onChange": (color: string) => void
  /**
   * Swatches in a row of the popup
   *
   * @default 7
   */
  "columns"?: number
  /** Classes on the root element, eg. a utility like `stack-2` */
  "className"?: string
}

/**
 * A button that shows the picked color, its swatch and its name. A click
 * opens a popup of swatches. Base UI owns the keys, the focus and the ARIA.
 *
 * - An arrow key picks the next swatch and keeps the popup open, so the
 *   color shows live while the user moves
 * - A click, Enter or Space picks the swatch and closes the popup
 * - Esc closes it, and keeps the color picked so far
 *
 * @example
 * <ColorSelect
 *   aria-label="Grid"
 *   options={[
 *     { color: "var(--asd14-dark3)", label: "dark3" },
 *     { color: "var(--asd14-dark-aqua)", label: "dark-aqua" },
 *   ]}
 *   value={gridColor}
 *   onChange={setGridColor}
 * />
 *
 * @see {@link Swatch} to show a color
 */
const ColorSelect: FC<ColorSelectProps> = ({
  "aria-label": ariaLabel,
  options,
  value,
  onChange,
  columns = 7,
  className,
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const picked = options.find(option => option.color === value)
  const gridStyle: CssVariableStyle = {
    "--asd14-color-select-columns": columns,
  }

  return (
    <Popover
      aria-label={ariaLabel}
      isOpen={isOpen}
      onChange={setIsOpen}
      trigger={
        <button
          type="button"
          className={cn(css["trigger"], className)}
          aria-label={`${ariaLabel}: ${picked?.label ?? value}`}>
          <Swatch color={value} />
          {picked?.label ?? value}
        </button>
      }>
      <Box hasShadow={true} className="p-1">
        <div style={gridStyle}>
          <BaseRadioGroup
            className={css["grid"]}
            aria-label={ariaLabel}
            value={value}
            onValueChange={next => {
              if (typeof next === "string") {
                onChange(next)
              }
            }}>
            {options.map(option => (
              // A native button: a press on it does not start the swipe of a
              // drawer around it, which would take the click
              <BaseRadio.Root
                key={option.color}
                nativeButton={true}
                render={<button type="button" />}
                className={css["option"]}
                // A click, or Space on the native button, closes the popup. Base
                // UI cancels Enter's click, so Enter closes it here. An arrow
                // moves the pick and keeps it open
                onClick={() => {
                  setIsOpen(false)
                }}
                onKeyDown={event => {
                  if (event.key === "Enter") {
                    setIsOpen(false)
                  }
                }}
                value={option.color}
                aria-label={option.label}
                title={option.label}>
                <Swatch color={option.color} />
              </BaseRadio.Root>
            ))}
          </BaseRadioGroup>
        </div>
      </Box>
    </Popover>
  )
}

ColorSelect.displayName = "ASD14ColorSelect"

export { ColorSelect }
export type { ColorOption, ColorSelectProps }
