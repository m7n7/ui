import { Checkbox, Field, FieldGroup, TextInput } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const NarrowGroup: FC = () => {
  const [isAbstract, setIsAbstract] = useState(false)

  return (
    <div className="grid grid-cols-3 gap-2">
      <FieldGroup orientation="horizontal">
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
    </div>
  )
}

export { NarrowGroup }
