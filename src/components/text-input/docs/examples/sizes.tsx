import { Field, FieldGroup, TextInput } from "@asd14/ui"
import type { FC } from "react"

const Sizes: FC = () => (
  <FieldGroup className="max-width-md" orientation="horizontal">
    <Field label="Small" size="sm">
      <TextInput size="sm" placeholder="sm, 1 row" />
    </Field>
    <Field label="Medium">
      <TextInput placeholder="md, 2 rows" />
    </Field>
    <Field label="Large" size="lg">
      <TextInput size="lg" placeholder="lg, 3 rows" />
    </Field>
  </FieldGroup>
)

export { Sizes }
