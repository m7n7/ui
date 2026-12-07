import { Combobox, Field } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const GroupedItems: FC = () => {
  const [value, setValue] = useState<string | undefined>(undefined)

  return (
    <Field className="max-width-sm" label="Term">
      <Combobox
        placeholder="Search terms"
        groups={[
          {
            label: "Classes",
            items: [
              { value: "agent", label: "Agent" },
              { value: "organization", label: "Organization" },
              { value: "person", label: "Person" },
            ],
          },
          {
            label: "Properties",
            items: [
              { value: "has-member", label: "hasMember" },
              { value: "has-name", label: "hasName" },
            ],
          },
        ]}
        value={value}
        onChange={setValue}
      />
    </Field>
  )
}

export { GroupedItems }
