import { Field, NumberInput } from "@asd14/ui"
import type { FC } from "react"

const MinMax: FC = () => (
  <Field className="max-width-sm" label="Columns">
    <NumberInput min={1} max={12} defaultValue={4} />
  </Field>
)

export { MinMax }
