import { Field, PasswordInput } from "@asd14/ui"
import type { FC } from "react"

const Invalid: FC = () => (
  <Field className="max-width-sm" label="Password">
    <PasswordInput autoComplete="off" defaultValue="grv" isInvalid={true} />
  </Field>
)

export { Invalid }
