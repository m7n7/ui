import { EditableText, Field, FieldGroup } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const Sizes: FC = () => {
  const [small, setSmall] = useState("sm, 1 row")
  const [medium, setMedium] = useState("md, 2 rows")
  const [large, setLarge] = useState("lg, 3 rows")

  return (
    <FieldGroup orientation="horizontal">
      <Field label="Small" size="sm">
        <EditableText
          className="outline-dotted"
          label="Small"
          size="sm"
          value={small}
          onChange={setSmall}
        />
      </Field>
      <Field label="Medium">
        <EditableText
          className="outline-dotted"
          label="Medium"
          value={medium}
          onChange={setMedium}
        />
      </Field>
      <Field label="Large" size="lg">
        <EditableText
          className="outline-dotted"
          label="Large"
          size="lg"
          value={large}
          onChange={setLarge}
        />
      </Field>
    </FieldGroup>
  )
}

export { Sizes }
