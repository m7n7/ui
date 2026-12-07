import { Field, Textarea } from "@mtnt/ui"
import type { FC } from "react"

const ReadOnly: FC = () => (
  <Field className="max-width-sm" label="Comment">
    <Textarea
      rows={2}
      defaultValue="The root of every class."
      readOnly={true}
    />
  </Field>
)

export { ReadOnly }
