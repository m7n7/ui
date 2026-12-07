import { Field, Textarea } from "@mtnt/ui"
import type { FC } from "react"

const Invalid: FC = () => (
  <Field className="max-width-sm" label="Comment">
    <Textarea rows={2} defaultValue="TODO" isInvalid={true} />
  </Field>
)

export { Invalid }
