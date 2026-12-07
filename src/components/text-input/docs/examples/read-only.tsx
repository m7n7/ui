import { Field, TextInput } from "@mtnt/ui"
import type { FC } from "react"

const ReadOnly: FC = () => (
  <Field className="max-width-sm" label="Id">
    <TextInput defaultValue="person-42" readOnly={true} />
  </Field>
)

export { ReadOnly }
