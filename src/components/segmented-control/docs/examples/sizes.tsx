import { Button, SegmentedControl } from "@asd14/ui"
import type { FC } from "react"

const OPTIONS = [
  { value: "sm", label: "Small", icon: "S" },
  { value: "md", label: "Medium", icon: "M" },
  { value: "lg", label: "Large", icon: "L" },
]

const Sizes: FC = () => (
  <div className="stack-1">
    <div className="flex items-start gap-2">
      <SegmentedControl
        aria-label="Small"
        size="sm"
        options={OPTIONS}
        defaultValue="md"
      />
      <Button size="sm">Small</Button>
    </div>
    <div className="flex items-start gap-2">
      <SegmentedControl
        aria-label="Default"
        options={OPTIONS}
        defaultValue="md"
      />
      <Button>Default</Button>
    </div>
    <div className="flex items-start gap-2">
      <SegmentedControl
        aria-label="Large"
        size="lg"
        options={OPTIONS}
        defaultValue="md"
      />
      <Button size="lg">Large</Button>
    </div>
  </div>
)

export { Sizes }
