import { Checkbox, Field, FieldGroup, Input } from "@asd14/ui"
import type { FC } from "react"

const NarrowGroup: FC = () => (
  <div className="grid grid-cols-3 gap-2">
    <FieldGroup orientation="horizontal">
      <Field label="Name">
        <Input placeholder="Person" />
      </Field>
      <Field label="Class" description="A noun, in the singular">
        <Input defaultValue="Organization" />
      </Field>
      <Checkbox>Abstract</Checkbox>
    </FieldGroup>
  </div>
)

export { NarrowGroup }
