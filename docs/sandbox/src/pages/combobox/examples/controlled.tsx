import { Combobox } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const Controlled: FC = () => {
  const [value, setValue] = useState<string | undefined>("person")

  return (
    <div className="stack-1 max-width-sm">
      <Combobox
        aria-label="Class"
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
      <span>{`Picked ${value ?? "none"}`}</span>
    </div>
  )
}

export { Controlled }
