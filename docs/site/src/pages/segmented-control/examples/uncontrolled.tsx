import { SegmentedControl } from "@asd14/ui"
import type { FC } from "react"

const Uncontrolled: FC = () => (
  <SegmentedControl
    aria-label="Text size"
    options={[
      { value: "sm", label: "Small", icon: "S" },
      { value: "md", label: "Medium", icon: "M" },
      { value: "lg", label: "Large", icon: "L" },
    ]}
    defaultValue="md"
  />
)

export { Uncontrolled }
