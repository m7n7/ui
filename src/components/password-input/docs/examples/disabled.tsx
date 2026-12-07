import { Field, PasswordInput } from "@mtnt/ui"
import type { FC } from "react"

const Disabled: FC = () => (
  <Field className="max-width-sm" label="Password">
    <PasswordInput autoComplete="off" defaultValue="gruvbox" disabled={true} />
  </Field>
)

export { Disabled }
