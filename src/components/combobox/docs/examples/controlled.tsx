import { Combobox, Field } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const Controlled: FC = () => {
  const [value, setValue] = useState<string | undefined>("person")

  return (
    <Field
      className="max-width-sm"
      label="Class"
      description={`Picked ${value ?? "none"}`}>
      <Combobox
        groups={[
          {
            label: "Classes",
            items: [
              { value: "agent", label: "Agent" },
              { value: "person", label: "Person" },
            ],
          },
        ]}
        value={value}
        onChange={setValue}
      />
    </Field>
  )
}

export { Controlled }
