import { FieldGroup, Switch } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const Switches: FC = () => {
  const [isSmooth, setIsSmooth] = useState(true)
  const [isOff, setIsOff] = useState(false)
  const [isOn, setIsOn] = useState(true)

  return (
    <FieldGroup className="max-width-sm">
      <Switch isChecked={isSmooth} onChange={setIsSmooth}>
        Smooth zoom
      </Switch>
      <Switch isChecked={isOff} onChange={setIsOff} disabled={true}>
        Off
      </Switch>
      <Switch isChecked={isOn} onChange={setIsOn} disabled={true}>
        On
      </Switch>
    </FieldGroup>
  )
}

export { Switches }
