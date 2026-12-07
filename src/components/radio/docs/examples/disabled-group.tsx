import { Radio, RadioGroup } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const DisabledGroup: FC = () => {
  const [range, setRange] = useState<string | undefined>("text")

  return (
    <RadioGroup label="Range" value={range} onChange={setRange} disabled={true}>
      <Radio value="text">Text</Radio>
      <Radio value="number">Number</Radio>
    </RadioGroup>
  )
}

export { DisabledGroup }
