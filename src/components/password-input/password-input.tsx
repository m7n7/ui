import { Input as BaseInput } from "@base-ui/react/input"
import { useState } from "react"
import type { FC } from "react"

import { PASSWORD_INPUT_LABELS } from "./labels.js"
import type { PasswordInputLabels } from "./labels.js"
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
   * The strings PasswordInput writes on its own, eg. in the language of the page.
   * Each one left out keeps its default, from `PASSWORD_INPUT_LABELS`
   */
  labels?: Partial<PasswordInputLabels>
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
  labels,
  disabled,
  ...props
}) => {
  const { toggle } = { ...PASSWORD_INPUT_LABELS, ...labels }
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
        aria-label={toggle}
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
