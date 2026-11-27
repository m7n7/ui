import { Field, Input } from "@asd14/ui"
import type { FC } from "react"

const States: FC = () => (
  <div className="stack-2 max-width-sm">
    <Field label="Name">
      <Input placeholder="Person" />
    </Field>
    <Field label="Class" description="A noun, in the singular">
      <Input defaultValue="Organization" />
    </Field>
    <Field label="Version" error="Type a version, eg. 1.0.0">
      <Input defaultValue="1.0" />
    </Field>
  </div>
)

export { States }
