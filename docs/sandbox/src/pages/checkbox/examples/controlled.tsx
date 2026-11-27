import { Checkbox } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const Controlled: FC = () => {
  const [isGridShown, setIsGridShown] = useState(false)

  return (
    <div className="flex flex-col items-start stack-1">
      <Checkbox isChecked={isGridShown} onChange={setIsGridShown}>
        Grid
      </Checkbox>
      <span>{isGridShown ? "The grid is on" : "The grid is off"}</span>
    </div>
  )
}

export { Controlled }
