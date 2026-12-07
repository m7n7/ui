import { Checkbox, Field, FieldGroup, TextInput } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const HorizontalGroup: FC = () => {
  const [isAbstract, setIsAbstract] = useState(false)

  return (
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
      <Checkbox isChecked={isAbstract} onChange={setIsAbstract}>
        Abstract
      </Checkbox>
    </FieldGroup>
  )
}

export { HorizontalGroup }
