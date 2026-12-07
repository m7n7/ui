import { Field, TextInput } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

/**
 * A Field that checks the email on each change, so the error shows as the user
 * types.
 *
 * @example
 * <CheckedAsTheUserTypes />
 */
const CheckedAsTheUserTypes: FC = () => {
  const [email, setEmail] = useState("ada@")
  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  return (
    <Field
      className="max-width-sm"
      label="Email"
      error={isValid ? undefined : "Type an email, eg. ada@example.com"}>
      <TextInput
        type="email"
        value={email}
        onChange={event => {
          setEmail(event.target.value)
        }}
      />
    </Field>
  )
}

export { CheckedAsTheUserTypes }
