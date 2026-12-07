import { Switch } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const Controlled: FC = () => {
  const [isSmooth, setIsSmooth] = useState(true)

  return (
    <Switch isChecked={isSmooth} onChange={setIsSmooth}>
      Smooth zoom
    </Switch>
  )
}

export { Controlled }
