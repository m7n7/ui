/* eslint-disable react/boolean-prop-naming --
   `disabled` is the native name */

import { Switch as BaseSwitch } from "@base-ui/react/switch"
import type { FC, ReactNode } from "react"

import css from "./switch.module.css"
import { cn } from "../../utils/cn.js"

type SwitchProps = {
  /** Visible name of the switch, one column right of it. Screen readers read it too */
  children: ReactNode
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
  /** Whether the switch is on. Pass it with `onChange` */
  isChecked?: boolean
  /**
   * Whether the switch starts on, when it keeps its own state
   *
   * @default false
   */
  defaultIsChecked?: boolean
  /** Switch calls it with the new state when the user turns it on or off */
  onChange?: (isChecked: boolean) => void
  /** Identifies the value when a form submits it */
  name?: string
  /**
   * Whether the user cannot turn it on or off
   *
   * @default false
   */
  disabled?: boolean
}

/**
 * A switch that turns a setting on or off, with its label. A block 2 columns
 * wide slides along a line: green at the end when on, gray at the start when
 * off. Base UI owns the keys, the focus and the ARIA.
 *
 * @example
 * <Switch isChecked={isSmooth} onChange={setIsSmooth}>
 *   Smooth zoom
 * </Switch>
 *
 * @see {@link Checkbox} for an option a form sends
 */
const Switch: FC<SwitchProps> = ({
  children,
  className,
  isChecked,
  defaultIsChecked,
  onChange,
  name,
  disabled,
}) => (
  <label className={cn(css["base"], className)}>
    <BaseSwitch.Root
      className={css["track"]}
      checked={isChecked}
      defaultChecked={defaultIsChecked}
      onCheckedChange={onChange}
      name={name}
      disabled={disabled}>
      <BaseSwitch.Thumb className={css["thumb"]} />
    </BaseSwitch.Root>
    {children}
  </label>
)

Switch.displayName = "ASD14Switch"

export { Switch }
export type { SwitchProps }
