import { Combobox, Field } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const WithoutTheBorder: FC = () => {
  const [value, setValue] = useState<string | undefined>(undefined)

  return (
    <Field className="max-width-sm" label="Term">
      <Combobox
        placeholder="Search terms"
        hasPopupBorder={false}
        groups={[
          {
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

export { WithoutTheBorder }
