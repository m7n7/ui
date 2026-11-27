import { Radio, RadioGroup } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const Group: FC = () => {
  const [cardinality, setCardinality] = useState<string | undefined>("one")

  return (
    <div className="stack-1">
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

export { Group }
