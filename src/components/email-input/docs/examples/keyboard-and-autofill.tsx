import { EmailInput, Field } from "@asd14/ui"
import type { FC } from "react"

const KeyboardAndAutofill: FC = () => (
  <div className="stack-2 max-width-sm">
    <Field
      label="Email"
      description="The browser offers the addresses it saved">
      <EmailInput name="email" placeholder="ada@example.com" />
    </Field>
    <Field label="Sign in as">
      <EmailInput name="username" autoComplete="username" />
    </Field>
  </div>
)

export { KeyboardAndAutofill }
