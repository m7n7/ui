import { Field, NumberInput } from "@asd14/ui"
import type { FC } from "react"

const Disabled: FC = () => (
  <Field className="max-width-sm" label="Columns">
    <NumberInput defaultValue={4} disabled={true} />
  </Field>
)

export { Disabled }
