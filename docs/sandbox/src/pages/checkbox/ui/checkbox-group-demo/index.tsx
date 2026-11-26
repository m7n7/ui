import { Checkbox, CheckboxGroup } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

/**
 * A CheckboxGroup the page controls, and a line under it that names the
 * checked options.
 *
 * @example
 * <CheckboxGroupDemo />
 */
const CheckboxGroupDemo: FC = () => {
  const [layers, setLayers] = useState(["grid"])

  return (
    <div className="stack-1 font-mono">
      <CheckboxGroup label="Show" value={layers} onChange={setLayers}>
        <Checkbox value="grid">Grid</Checkbox>
        <Checkbox value="baseline">Baseline</Checkbox>
        <Checkbox value="rulers" disabled={true}>
          Rulers
        </Checkbox>
      </CheckboxGroup>
      <span>{`Checked ${layers.length !== 0 ? layers.join(", ") : "none"}`}</span>
    </div>
  )
}

export { CheckboxGroupDemo }
