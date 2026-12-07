import { Field, NumberInput } from "@asd14/ui"
import type { FC } from "react"

const Labels: FC = () => (
  <Field className="max-width-sm" label="Aantal">
    <NumberInput
      defaultValue={4}
      labels={{ increment: "Meer", decrement: "Minder" }}
    />
  </Field>
)

export { Labels }
