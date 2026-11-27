import { SegmentedControl } from "@asd14/ui"
import type { FC } from "react"

const AnyCount: FC = () => (
  <div className="flex flex-col items-start stack-1">
    <SegmentedControl
      aria-label="Layout"
      options={[
        { value: "list", label: "List", icon: "≡" },
        { value: "grid", label: "Grid", icon: "▦" },
      ]}
      defaultValue="list"
    />
    <SegmentedControl
      aria-label="Heading level"
      options={[
        { value: "1", label: "Level 1", icon: "1" },
        { value: "2", label: "Level 2", icon: "2" },
        { value: "3", label: "Level 3", icon: "3" },
        { value: "4", label: "Level 4", icon: "4" },
        { value: "5", label: "Level 5", icon: "5" },
      ]}
      defaultValue="2"
    />
  </div>
)

export { AnyCount }
