import { Field, EmailInput } from "@asd14/ui"
import type { FC } from "react"

const ReadOnly: FC = () => (
  <Field className="max-width-sm" label="Email">
    <EmailInput defaultValue="ada@example.com" readOnly={true} />
  </Field>
)

export { ReadOnly }
