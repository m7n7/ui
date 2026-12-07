import { Field, FieldGroup, PasswordInput } from "@asd14/ui"
import type { FC } from "react"

const Sizes: FC = () => (
  <FieldGroup className="max-width-md" orientation="horizontal">
    <Field label="Small" size="sm">
      <PasswordInput size="sm" autoComplete="off" placeholder="sm, 1 row" />
    </Field>
    <Field label="Medium">
      <PasswordInput autoComplete="off" placeholder="md, 2 rows" />
    </Field>
    <Field label="Large" size="lg">
      <PasswordInput size="lg" autoComplete="off" placeholder="lg, 3 rows" />
    </Field>
  </FieldGroup>
)

export { Sizes }
