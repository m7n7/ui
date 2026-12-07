import { Slider } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const Controlled: FC = () => {
  const [zoomStep, setZoomStep] = useState(0.25)

  return (
    <div className="grid grid-cols-2 items-center gap-2">
      <Slider
        aria-label="Zoom step"
        min={0.1}
        max={0.5}
        step={0.1}
        value={zoomStep}
        onChange={setZoomStep}
      />
      <span className="font-mono">{zoomStep.toFixed(2)}</span>
    </div>
  )
}

export { Controlled }
