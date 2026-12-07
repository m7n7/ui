import { Combobox, Field } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const Labels: FC = () => {
  const [value, setValue] = useState<string | undefined>(undefined)

  return (
    <Field className="max-width-sm" label="Klasse">
      <Combobox
        placeholder="Zoek een klasse"
        labels={{ trigger: "Lijst openen", empty: "Geen resultaat" }}
        groups={[
          {
            label: "Klassen",
            items: [
              { value: "agent", label: "Agent" },
              { value: "person", label: "Persoon" },
            ],
          },
        ]}
        value={value}
        onChange={setValue}
      />
    </Field>
  )
}

export { Labels }
