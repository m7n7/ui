import { Field, EmailInput } from "@asd14/ui"
import type { FC } from "react"

const Invalid: FC = () => (
  <Field className="max-width-sm" label="Email">
    <EmailInput defaultValue="ada@example" isInvalid={true} />
  </Field>
)

export { Invalid }
