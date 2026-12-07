import { Field, EmailInput } from "@mtnt/ui"
import type { FC } from "react"

const Disabled: FC = () => (
  <Field className="max-width-sm" label="Email">
    <EmailInput defaultValue="ada@example.com" disabled={true} />
  </Field>
)

export { Disabled }
