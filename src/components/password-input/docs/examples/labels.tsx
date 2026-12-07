import { Field, PasswordInput } from "@asd14/ui"
import type { FC } from "react"

const Labels: FC = () => (
  <Field className="max-width-sm" label="Wachtwoord">
    <PasswordInput labels={{ toggle: "Toon wachtwoord" }} />
  </Field>
)

export { Labels }
