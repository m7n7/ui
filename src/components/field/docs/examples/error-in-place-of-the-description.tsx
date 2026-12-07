import { Field, FieldGroup, TextInput } from "@asd14/ui"
import type { FC } from "react"

const ErrorInPlaceOfTheDescription: FC = () => (
  <FieldGroup className="max-width-md" orientation="horizontal">
    <Field label="Version" description="Major, minor and patch">
      <TextInput defaultValue="1.0.0" />
    </Field>
    <Field
      label="Next version"
      description="Major, minor and patch"
      error="Type a version, eg. 1.1.0">
      <TextInput defaultValue="1.1" />
    </Field>
  </FieldGroup>
)

export { ErrorInPlaceOfTheDescription }
