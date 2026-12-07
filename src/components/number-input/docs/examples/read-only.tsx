import { Field, NumberInput } from "@asd14/ui"
import type { FC } from "react"

const ReadOnly: FC = () => (
  <Field className="max-width-sm" label="Columns">
    <NumberInput defaultValue={4} readOnly={true} />
  </Field>
)

export { ReadOnly }
