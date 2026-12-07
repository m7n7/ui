import { Combobox, Field } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const FlatList: FC = () => {
  const [value, setValue] = useState<string | undefined>(undefined)

  return (
    <Field className="max-width-sm" label="Font">
      <Combobox
        placeholder="Search fonts"
        groups={[
          {
            items: [
              { value: "gohu", label: "Gohu" },
              { value: "jetbrains-mono", label: "JetBrains Mono" },
              { value: "fira-code", label: "Fira Code" },
            ],
          },
        ]}
        value={value}
        onChange={setValue}
      />
    </Field>
  )
}

export { FlatList }
