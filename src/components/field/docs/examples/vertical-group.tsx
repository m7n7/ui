import { Checkbox, Field, FieldGroup, TextInput } from "@asd14/ui"
import type { FC } from "react"

const VerticalGroup: FC = () => (
  <FieldGroup className="max-width-sm">
    <Field label="Name">
      <TextInput placeholder="Person" />
    </Field>
    <Field label="Class" description="A noun, in the singular">
      <TextInput defaultValue="Organization" />
    </Field>
    <Checkbox>Abstract</Checkbox>
  </FieldGroup>
)

export { VerticalGroup }
