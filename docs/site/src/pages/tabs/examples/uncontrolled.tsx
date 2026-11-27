import { Tabs } from "@asd14/ui"
import type { FC } from "react"

const Uncontrolled: FC = () => (
  <Tabs
    aria-label="Settings"
    defaultValue="grid"
    tabs={[
      { value: "theme", label: "Theme", content: <p>Pick a color scheme.</p> },
      { value: "grid", label: "Grid", content: <p>Cells are 8×16px.</p> },
    ]}
  />
)

export { Uncontrolled }
