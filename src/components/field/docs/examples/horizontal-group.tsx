import { Button, Checkbox, Field, FieldGroup, TextInput } from "@asd14/ui"
import type { FC } from "react"

const HorizontalGroup: FC = () => (
  <FieldGroup className="max-width-md" orientation="horizontal">
    <Field label="Name">
      <TextInput placeholder="Person" />
    </Field>
    <Field label="Class" description="A noun, in the singular">
      <TextInput defaultValue="Organization" />
    </Field>
    <Field label="Parent class">
      <TextInput defaultValue="Agent" />
    </Field>
    <Checkbox>Abstract</Checkbox>
    <div className="flex flex-wrap items-center gap-1">
      <Button type="submit">Save</Button>
      <Button variant="secondary">Cancel</Button>
    </div>
  </FieldGroup>
)

export { HorizontalGroup }
