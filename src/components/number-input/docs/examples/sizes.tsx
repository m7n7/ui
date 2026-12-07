import { Field, FieldGroup, NumberInput } from "@asd14/ui"
import type { FC } from "react"

const Sizes: FC = () => (
  <FieldGroup className="max-width-md" orientation="horizontal">
    <Field label="Small" size="sm">
      <NumberInput size="sm" defaultValue={1} />
    </Field>
    <Field label="Medium">
      <NumberInput defaultValue={2} />
    </Field>
    <Field label="Large" size="lg">
      <NumberInput size="lg" defaultValue={3} />
    </Field>
  </FieldGroup>
)

export { Sizes }
