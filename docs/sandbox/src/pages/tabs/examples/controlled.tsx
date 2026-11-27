import { Tabs } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const Controlled: FC = () => {
  const [value, setValue] = useState("grid")

  return (
    <div className="stack-1">
      <Tabs
        aria-label="Settings"
        value={value}
        onChange={setValue}
        tabs={[
          {
            value: "theme",
            label: "Theme",
            content: <p>Pick a color scheme.</p>,
          },
          { value: "grid", label: "Grid", content: <p>Cells are 8×16px.</p> },
        ]}
      />
      <span>{`Selected ${value}`}</span>
    </div>
  )
}

export { Controlled }
