import { Checkbox, Field, FieldGroup, TextInput } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const VerticalGroup: FC = () => {
  const [isAbstract, setIsAbstract] = useState(false)

  return (
    <FieldGroup className="max-width-sm">
      <Field label="Name">
        <TextInput placeholder="Person" />
      </Field>
      <Field label="Class" description="A noun, in the singular">
        <TextInput defaultValue="Organization" />
      </Field>
      <Checkbox isChecked={isAbstract} onChange={setIsAbstract}>
        Abstract
      </Checkbox>
    </FieldGroup>
  )
}

export { VerticalGroup }
