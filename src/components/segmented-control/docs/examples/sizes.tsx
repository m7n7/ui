import { Field, FieldGroup, SegmentedControl } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const OPTIONS = [
  { value: "sm", label: "Small", icon: "S" },
  { value: "md", label: "Medium", icon: "M" },
  { value: "lg", label: "Large", icon: "L" },
]

const Sizes: FC = () => {
  const [small, setSmall] = useState("md")
  const [medium, setMedium] = useState("md")
  const [large, setLarge] = useState("md")

  return (
    <FieldGroup className="max-width-md" orientation="horizontal">
      <Field label="Small" size="sm">
        <SegmentedControl
          aria-label="Small"
          size="sm"
          options={OPTIONS}
          value={small}
          onChange={setSmall}
        />
      </Field>
      <Field label="Default">
        <SegmentedControl
          aria-label="Default"
          options={OPTIONS}
          value={medium}
          onChange={setMedium}
        />
      </Field>
      <Field label="Large" size="lg">
        <SegmentedControl
          aria-label="Large"
          size="lg"
          options={OPTIONS}
          value={large}
          onChange={setLarge}
        />
      </Field>
    </FieldGroup>
  )
}

export { Sizes }
