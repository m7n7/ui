/** The strings PasswordInput renders */
type PasswordInputLabels = {
  /**
   * Names the eye for screen readers. It stays the same in both states:
   * `aria-pressed` tells whether the password shows
   */
  toggle: string
}

/** The English defaults of PasswordInputLabels */
const PASSWORD_INPUT_LABELS: PasswordInputLabels = {
  toggle: "Show password",
}

export { PASSWORD_INPUT_LABELS }
export type { PasswordInputLabels }
