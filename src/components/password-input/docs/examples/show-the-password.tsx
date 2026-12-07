import { Field, PasswordInput } from "@mtnt/ui"
import type { FC } from "react"

const ShowThePassword: FC = () => (
  <Field className="max-width-sm" label="Password">
    <PasswordInput autoComplete="off" defaultValue="gruvbox" />
  </Field>
)

export { ShowThePassword }
