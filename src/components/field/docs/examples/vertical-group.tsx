import { Checkbox, Field, FieldGroup, Input } from "@asd14/ui"
import type { FC } from "react"

const VerticalGroup: FC = () => (
  <FieldGroup className="max-width-sm">
    <Field label="Name">
      <Input placeholder="Person" />
    </Field>
    <Field label="Class" description="A noun, in the singular">
      <Input defaultValue="Organization" />
    </Field>
    <Checkbox>Abstract</Checkbox>
  </FieldGroup>
)

export { VerticalGroup }
