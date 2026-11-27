import { Checkbox } from "@asd14/ui"
import type { FC } from "react"

const States: FC = () => (
  <div className="flex flex-col items-start stack-1">
    <Checkbox>Unchecked</Checkbox>
    <Checkbox defaultIsChecked={true}>Checked</Checkbox>
    <Checkbox disabled={true}>Disabled</Checkbox>
    <Checkbox defaultIsChecked={true} disabled={true}>
      Disabled and checked
    </Checkbox>
  </div>
)

export { States }
