import { Field, TextInput } from "@asd14/ui"
import type { FC } from "react"

const Invalid: FC = () => (
  <Field className="max-width-sm" label="Version">
    <TextInput defaultValue="1.0" isInvalid={true} />
  </Field>
)

export { Invalid }
