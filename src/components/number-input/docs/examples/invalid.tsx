import { Field, NumberInput } from "@asd14/ui"
import type { FC } from "react"

const Invalid: FC = () => (
  <Field className="max-width-sm" label="Columns">
    <NumberInput defaultValue={13} isInvalid={true} />
  </Field>
)

export { Invalid }
