import { Field, Slider } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const Controlled: FC = () => {
  const [zoomStep, setZoomStep] = useState(0.25)

  return (
    <Field
      className="max-width-sm"
      label="Zoom step"
      description={zoomStep.toFixed(2)}>
      <Slider
        min={0.1}
        max={0.5}
        step={0.1}
        value={zoomStep}
        onChange={setZoomStep}
      />
    </Field>
  )
}

export { Controlled }
