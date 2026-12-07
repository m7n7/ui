import { Field, SegmentedControl } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const Value: FC = () => {
  const [size, setSize] = useState<"sm" | "md" | "lg">("md")

  return (
    <Field
      className="max-width-sm"
      label="Text size"
      description={`Picked ${size}`}>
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
    </Field>
  )
}

export { Value }
