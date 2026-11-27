import { Button, GearIcon, SegmentedControl } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const Sizes: FC = () => {
  const [size, setSize] = useState<"sm" | "md" | "lg">("md")

  return (
    <div className="flex flex-wrap items-start gap-2">
      <Button size="sm">Small</Button>
      <Button>Default</Button>
      <Button size="lg">Large</Button>
      <Button size="icon" aria-label="Settings">
        <GearIcon />
      </Button>
      <SegmentedControl
        aria-label="Text size"
        options={[
          { value: "sm", label: "Small", icon: "S" },
          { value: "md", label: "Medium", icon: "M" },
          { value: "lg", label: "Large", icon: "L" },
        ]}
        value={size}
        onChange={setSize}
      />
    </div>
  )
}

export { Sizes }
