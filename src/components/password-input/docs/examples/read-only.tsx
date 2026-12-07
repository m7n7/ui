import { Field, PasswordInput } from "@asd14/ui"
import type { FC } from "react"

const ReadOnly: FC = () => (
  <Field className="max-width-sm" label="Password">
    <PasswordInput autoComplete="off" defaultValue="gruvbox" readOnly={true} />
  </Field>
)

export { ReadOnly }
