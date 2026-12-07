import { Input as BaseInput } from "@base-ui/react/input"
import { useState } from "react"
import type { FC } from "react"

import { PASSWORD_INPUT_LABELS } from "./labels.js"
import type { PasswordInputLabels } from "./labels.js"
import css from "./password-input.module.css"
import { blurOnEscape } from "../../utils/blur-on-escape.js"
import { cn } from "../../utils/cn.js"
import { EyeClosedIcon, EyeIcon } from "../icon/index.js"
import type { TextInputProps } from "../text-input/text-input.js"

/**
 * The props of `TextInput`, but `type`: the toggle sets it
 */
type PasswordInputProps = Omit<TextInputProps, "type"> & {
  /**
   * The strings PasswordInput renders. Useful for i18n and screen readers. A
   * key left out uses its English default, from `PASSWORD_INPUT_LABELS`
   */
  labels?: Partial<PasswordInputLabels>
}

/**
 * `TextInput` for a password, with an eye on its right that shows and hides the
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
  size = "md",
  isInvalid = false,
  labels,
  disabled,
  onKeyDown,
  ...props
}) => {
  const { toggle } = { ...PASSWORD_INPUT_LABELS, ...labels }
  const [isShown, setIsShown] = useState(false)

  return (
    <div className={cn(css["base"], css[`size-${size}`], className)}>
      <BaseInput
        className={css["input"]}
        type={isShown ? "text" : "password"}
        disabled={disabled}
        {...(isInvalid ? { "aria-invalid": true } : {})}
        {...props}
        onKeyDown={event => {
          onKeyDown?.(event)
          blurOnEscape(event)
        }}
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
