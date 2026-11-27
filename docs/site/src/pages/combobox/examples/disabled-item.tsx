import { Combobox } from "@asd14/ui"
import type { FC } from "react"

const DisabledItem: FC = () => (
  <div className="max-width-sm">
    <Combobox
      aria-label="Export format"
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
    />
  </div>
)

export { DisabledItem }
