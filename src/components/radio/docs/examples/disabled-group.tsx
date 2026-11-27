import { Radio, RadioGroup } from "@asd14/ui"
import type { FC } from "react"

const DisabledGroup: FC = () => (
  <RadioGroup label="Range" defaultValue="text" disabled={true}>
    <Radio value="text">Text</Radio>
    <Radio value="number">Number</Radio>
  </RadioGroup>
)

export { DisabledGroup }
