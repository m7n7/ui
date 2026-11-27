import { Checkbox, CheckboxGroup } from "@asd14/ui"
import type { FC } from "react"

const UncontrolledGroup: FC = () => (
  <CheckboxGroup label="Show" defaultValue={["grid"]}>
    <Checkbox value="grid">Grid</Checkbox>
    <Checkbox value="baseline">Baseline</Checkbox>
  </CheckboxGroup>
)

export { UncontrolledGroup }
