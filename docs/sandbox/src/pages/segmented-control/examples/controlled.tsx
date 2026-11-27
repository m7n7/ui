import { SegmentedControl } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const Controlled: FC = () => {
  const [size, setSize] = useState<"sm" | "md" | "lg">("md")

  return (
    <div className="flex flex-col items-start stack-1">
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
      <span>{`Picked ${size}`}</span>
    </div>
  )
}

export { Controlled }
