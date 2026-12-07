import { Field, Textarea } from "@asd14/ui"
import type { FC } from "react"

const Disabled: FC = () => (
  <Field className="max-width-sm" label="Comment">
    <Textarea
      rows={2}
      defaultValue="The root of every class."
      disabled={true}
    />
  </Field>
)

export { Disabled }
