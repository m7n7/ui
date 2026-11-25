import { TriStateSwitch } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

/**
 * A TriStateSwitch the page controls, to pick a text size.
 *
 * @example
 * <TextSize />
 */
const TextSize: FC = () => {
  const [size, setSize] = useState<"sm" | "md" | "lg">("md")

  return (
    <TriStateSwitch
      label="Text size"
      options={[
        { value: "sm", label: "Small", icon: "S" },
        { value: "md", label: "Medium", icon: "M" },
        { value: "lg", label: "Large", icon: "L" },
      ]}
      value={size}
      onChange={setSize}
    />
  )
}

export { TextSize }
