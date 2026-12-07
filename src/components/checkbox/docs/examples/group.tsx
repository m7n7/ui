import { Checkbox, CheckboxGroup } from "@mtnt/ui"
import { useState } from "react"
import type { FC } from "react"

const Group: FC = () => {
  const [layers, setLayers] = useState(["grid"])

  return (
    <CheckboxGroup label="Show" value={layers} onChange={setLayers}>
      <Checkbox value="grid">Grid</Checkbox>
      <Checkbox value="baseline">Baseline</Checkbox>
      <Checkbox value="rulers" disabled={true}>
        Rulers
      </Checkbox>
    </CheckboxGroup>
  )
}

export { Group }
