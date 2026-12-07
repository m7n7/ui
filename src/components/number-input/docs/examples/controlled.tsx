import { NumberInput } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const Controlled: FC = () => {
  const [zoomStep, setZoomStep] = useState<number | undefined>(0.3)

  return (
    <div className="grid grid-cols-2 items-center gap-2">
      <NumberInput
        aria-label="Zoom step"
        min={0.1}
        max={0.5}
        step={0.1}
        value={zoomStep}
        onChange={setZoomStep}
      />
      <span className="font-mono">{zoomStep?.toFixed(2) ?? "empty"}</span>
    </div>
  )
}

export { Controlled }
