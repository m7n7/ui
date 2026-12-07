import { Field, TextInput } from "@asd14/ui"
import type { FC } from "react"

const Disabled: FC = () => (
  <Field className="max-width-sm" label="Name">
    <TextInput defaultValue="Thing" disabled={true} />
  </Field>
)

export { Disabled }
