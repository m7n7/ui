import { Field, PasswordInput } from "@asd14/ui"
import type { FC } from "react"

const ShowThePassword: FC = () => (
  <div className="stack-2 max-width-sm">
    <Field label="Password">
      <PasswordInput autoComplete="new-password" placeholder="secret" />
    </Field>
    <Field label="Filled" description="At least 6 characters">
      <PasswordInput autoComplete="off" defaultValue="gruvbox" />
    </Field>
  </div>
)

export { ShowThePassword }
