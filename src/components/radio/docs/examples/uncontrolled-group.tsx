import { Radio, RadioGroup } from "@asd14/ui"
import type { FC } from "react"

const UncontrolledGroup: FC = () => (
  <RadioGroup label="Cardinality" defaultValue="one">
    <Radio value="one">One</Radio>
    <Radio value="many">Many</Radio>
  </RadioGroup>
)

export { UncontrolledGroup }
