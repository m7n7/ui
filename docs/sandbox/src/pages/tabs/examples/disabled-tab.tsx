import { Tabs } from "@asd14/ui"
import type { FC } from "react"

const DisabledTab: FC = () => (
  <Tabs
    aria-label="Export"
    tabs={[
      { value: "csv", label: "CSV", content: <p>One row per line.</p> },
      { value: "json", label: "JSON", content: <p>One object per row.</p> },
      { value: "xlsx", label: "XLSX", content: <p>Soon.</p>, disabled: true },
    ]}
  />
)

export { DisabledTab }
