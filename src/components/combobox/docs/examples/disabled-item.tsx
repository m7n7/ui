import { Combobox, Field } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const DisabledItem: FC = () => {
  const [value, setValue] = useState<string | undefined>(undefined)

  return (
    <Field className="max-width-sm" label="Export format">
      <Combobox
        placeholder="Pick a format"
        groups={[
          {
            items: [
              { value: "csv", label: "CSV" },
              { value: "json", label: "JSON" },
              { value: "xlsx", label: "XLSX", disabled: true },
            ],
          },
        ]}
        value={value}
        onChange={setValue}
      />
    </Field>
  )
}

export { DisabledItem }
