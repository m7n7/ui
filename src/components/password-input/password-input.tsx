import { Input as BaseInput } from "@base-ui/react/input"
import { useState } from "react"
import type { FC } from "react"

import css from "./password-input.module.css"
import { cn } from "../../utils/cn.js"
import { EyeClosedIcon } from "../icon/eye-closed-icon.js"
import { EyeIcon } from "../icon/eye-icon.js"
import type { InputProps } from "../input/input.js"

/**
 * The props of `Input`, but `type`: the toggle sets it
 */
type PasswordInputProps = Omit<InputProps, "type"> & {
  /**
   * Name of the toggle for screen readers. It stays the same in both states:
   * `aria-pressed` tells whether the password shows
   *
   * @default "Show password"
   */
  toggleLabel?: string
}

/**
 * `Input` for a password, with an eye on its right that shows and hides the
 * text. The eye is a toggle button, next in the tab order. Name it with a
 * `Field`, a `Label`, or `aria-label`.
 *
 * @example
 * <Field label="Password">
 *   <PasswordInput name="password" autoComplete="current-password" />
 * </Field>
 */
const PasswordInput: FC<PasswordInputProps> = ({
  className,
  toggleLabel = "Show password",
  disabled,
  ...props
}) => {
  const [isShown, setIsShown] = useState(false)

  return (
    <div className={cn(css["base"], className)}>
      <BaseInput
        className={css["input"]}
        type={isShown ? "text" : "password"}
        disabled={disabled}
        {...props}
      />
      <button
        className={css["toggle"]}
        type="button"
        aria-label={toggleLabel}
        aria-pressed={isShown}
        disabled={disabled}
        onClick={() => {
          setIsShown(!isShown)
        }}>
        {isShown ? <EyeClosedIcon /> : <EyeIcon />}
      </button>
    </div>
  )
}

PasswordInput.displayName = "ASD14PasswordInput"

export { PasswordInput }
export type { PasswordInputProps }
