import { Field, TextInput } from "@mtnt/ui"
import type { FC } from "react"

type TextFieldProps = {
  label: string
  value: string
  onChange: (value: string) => void
  /** Tells what to type, eg. "Minute, hour, day, month, weekday" */
  description?: string
}

/** One line of text in the form of a node, with its name above it. */
const TextField: FC<TextFieldProps> = ({
  label,
  value,
  onChange,
  description,
}) => (
  <Field label={label} description={description}>
    <TextInput
      value={value}
      onChange={event => {
        onChange(event.target.value)
      }}
    />
  </Field>
)

export { TextField }
