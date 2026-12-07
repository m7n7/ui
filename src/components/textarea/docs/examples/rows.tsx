import { Field, FieldGroup, Textarea } from "@asd14/ui"
import type { FC } from "react"

const PERSON_LINES = [
  "A person, alive or dead,",
  "real or imagined,",
  "with a name.",
].join("\n")

const Rows: FC = () => (
  <FieldGroup className="max-width-sm">
    <Field label="One row">
      <Textarea rows={1} placeholder="A label" />
    </Field>
    <Field label="Three rows">
      <Textarea rows={3} defaultValue={PERSON_LINES} />
    </Field>
  </FieldGroup>
)

export { Rows }
