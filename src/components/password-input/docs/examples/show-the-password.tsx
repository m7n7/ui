import { Field, PasswordInput } from "@asd14/ui"
import type { FC } from "react"

const ShowThePassword: FC = () => (
  <Field className="max-width-sm" label="Password">
    <PasswordInput autoComplete="off" defaultValue="gruvbox" />
  </Field>
)

export { ShowThePassword }
