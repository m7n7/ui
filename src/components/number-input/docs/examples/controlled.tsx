import { Field, NumberInput } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const Controlled: FC = () => {
  const [zoomStep, setZoomStep] = useState<number | undefined>(0.3)

  return (
    <div className="stack-1 max-width-sm">
      <Field label="Zoom step">
        <NumberInput
          min={0.1}
          max={0.5}
          step={0.1}
          value={zoomStep}
          onChange={setZoomStep}
        />
      </Field>
      <span className="font-mono">{zoomStep?.toFixed(2) ?? "empty"}</span>
    </div>
  )
}

export { Controlled }
