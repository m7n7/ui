import { Field, FieldGroup, EmailInput } from "@asd14/ui"
import type { FC } from "react"

const Sizes: FC = () => (
  <FieldGroup className="max-width-md" orientation="horizontal">
    <Field label="Small" size="sm">
      <EmailInput size="sm" placeholder="sm@example.com" />
    </Field>
    <Field label="Medium">
      <EmailInput placeholder="md@example.com" />
    </Field>
    <Field label="Large" size="lg">
      <EmailInput size="lg" placeholder="lg@example.com" />
    </Field>
  </FieldGroup>
)

export { Sizes }
