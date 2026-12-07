import { Switch } from "@asd14/ui"
import type { FC } from "react"

const Disabled: FC = () => (
  <div className="flex flex-col">
    <Switch disabled={true}>Off</Switch>
    <Switch defaultIsChecked={true} disabled={true}>
      On
    </Switch>
  </div>
)

export { Disabled }
