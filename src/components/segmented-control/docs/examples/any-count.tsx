import { Field, FieldGroup, SegmentedControl } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const AnyCount: FC = () => {
  const [layout, setLayout] = useState("list")
  const [level, setLevel] = useState("2")

  return (
    <FieldGroup className="max-width-md" orientation="horizontal">
      <Field label="Layout">
        <SegmentedControl
          aria-label="Layout"
          options={[
            { value: "list", label: "List", icon: "≡" },
            { value: "grid", label: "Grid", icon: "▦" },
          ]}
          value={layout}
          onChange={setLayout}
        />
      </Field>
      <Field label="Heading level">
        <SegmentedControl
          aria-label="Heading level"
          options={[
            { value: "1", label: "Level 1", icon: "1" },
            { value: "2", label: "Level 2", icon: "2" },
            { value: "3", label: "Level 3", icon: "3" },
            { value: "4", label: "Level 4", icon: "4" },
            { value: "5", label: "Level 5", icon: "5" },
          ]}
          value={level}
          onChange={setLevel}
        />
      </Field>
    </FieldGroup>
  )
}

export { AnyCount }
