import type { FC } from "react"

import { TextInput } from "../text-input/text-input.js"
import type { TextInputProps } from "../text-input/text-input.js"

/**
 * The props of `TextInput`, but `type` and `inputMode`: EmailInput sets them
 */
type EmailInputProps = Omit<TextInputProps, "type" | "inputMode">

/**
 * `TextInput` for an email address. A phone shows its email keyboard, the
 * browser offers the addresses it saved, and the spell checker skips the
 * text. `autoComplete` defaults to `email`: pass `username` on a sign-in
 * form. Name it with a `Field`, a `Label`, or `aria-label`.
 *
 * @example
 * <Field label="Email">
 *   <EmailInput name="email" placeholder="ada@example.com" />
 * </Field>
 */
const EmailInput: FC<EmailInputProps> = props => (
  <TextInput
    type="email"
    inputMode="email"
    autoComplete="email"
    spellCheck={false}
    {...props}
  />
)

EmailInput.displayName = "ASD14EmailInput"

export { EmailInput }
export type { EmailInputProps }
