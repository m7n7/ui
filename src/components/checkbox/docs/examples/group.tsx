import { Checkbox, CheckboxGroup } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const Group: FC = () => {
  const [layers, setLayers] = useState(["grid"])

  return (
    <div className="stack-1">
      <CheckboxGroup label="Show" value={layers} onChange={setLayers}>
        <Checkbox value="grid">Grid</Checkbox>
        <Checkbox value="baseline">Baseline</Checkbox>
        <Checkbox value="rulers" disabled={true}>
          Rulers
        </Checkbox>
      </CheckboxGroup>
      <span>{`Checked ${layers.length === 0 ? "none" : layers.join(", ")}`}</span>
    </div>
  )
}

export { Group }
