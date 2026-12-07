import { Combobox, Field } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const FuzzyRanking: FC = () => {
  const [value, setValue] = useState<string | undefined>(undefined)

  return (
    <Field className="max-width-sm" label="Component">
      <Combobox
        placeholder="Search components"
        groups={[
          {
            label: "Forms",
            items: [
              { value: "button", label: "Button" },
              { value: "checkbox", label: "Checkbox" },
              { value: "combobox", label: "Combobox" },
            ],
          },
          {
            label: "Content",
            items: [
              { value: "callout", label: "Callout" },
              { value: "code-block", label: "CodeBlock" },
            ],
          },
        ]}
        value={value}
        onChange={setValue}
      />
    </Field>
  )
}

export { FuzzyRanking }
