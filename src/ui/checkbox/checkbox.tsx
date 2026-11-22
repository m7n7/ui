/* eslint-disable react/boolean-prop-naming --
   `disabled` is the native name */

import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox"
import type { FC, ReactNode } from "react"

import css from "./checkbox.module.css"
import { cn } from "../../utils/cn.js"

type CheckboxProps = {
  /** Visible name of the checkbox, one column right of the mark. Screen readers read it too */
  children: ReactNode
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
   * Whether the user cannot check or uncheck the box
   *
   * @default false
   */
  disabled?: boolean
}

/**
 * Mark of 3 glyphs, `[ ]`, and checked, `[■]`, with its label. Base UI owns
 * the keys, the focus and the ARIA.
 *
 * @example
 * <Checkbox isChecked={isGridOn} onChange={setGridOn}>
 *   Grid
 * </Checkbox>
 */
const Checkbox: FC<CheckboxProps> = ({
  children,
  className,
  isChecked,
  defaultIsChecked,
  onChange,
  disabled,
}) => (
  <label className={cn(css["base"], className)}>
    <BaseCheckbox.Root
      className={css["box"]}
      checked={isChecked}
      defaultChecked={defaultIsChecked}
      onCheckedChange={onChange}
      disabled={disabled}>
      {/* Gohu's `[`, `■` and `]`, one pixel per unit. Base UI renders the
          indicator only when the box is checked */}
      <svg
        className={css["drawing"]}
        viewBox="0 0 24 16"
        shapeRendering="crispEdges"
        aria-hidden={true}>
        <path d="M3 2h3v1h-3zM3 3h1v9h-1zM3 12h3v1h-3z" />
        <BaseCheckbox.Indicator
          className={css["indicator"]}
          render={<path d="M10 5h4v5h-4z" />}
        />
        <path d="M18 2h3v1h-3zM20 3h1v9h-1zM18 12h3v1h-3z" />
      </svg>
    </BaseCheckbox.Root>
    {children}
  </label>
)

Checkbox.displayName = "ASD14Checkbox"

export { Checkbox }
export type { CheckboxProps }
