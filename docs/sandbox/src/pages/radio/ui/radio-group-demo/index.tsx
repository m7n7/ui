import { Radio, RadioGroup } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

/**
 * A RadioGroup the page controls, and a line under it that names the picked
 * option.
 *
 * @example
 * <RadioGroupDemo />
 */
const RadioGroupDemo: FC = () => {
  const [cardinality, setCardinality] = useState<string | undefined>("one")

  return (
    <div className="stack-1 font-mono">
      <RadioGroup
        label="Cardinality"
        value={cardinality}
        onChange={setCardinality}>
        <Radio value="one">One</Radio>
        <Radio value="many">Many</Radio>
        <Radio value="none" disabled={true}>
          None
        </Radio>
      </RadioGroup>
      <span>{`Picked ${cardinality ?? "none"}`}</span>
    </div>
  )
}

export { RadioGroupDemo }
