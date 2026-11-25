import { Checkbox } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

/**
 * A Checkbox the page controls, and a line under it that says whether the grid
 * is on.
 *
 * @example
 * <ControlledCheckbox />
 */
const ControlledCheckbox: FC = () => {
  const [isGridShown, setIsGridShown] = useState(false)

  return (
    <div className="flex flex-col items-start stack-1 font-mono">
      <Checkbox isChecked={isGridShown} onChange={setIsGridShown}>
        Grid
      </Checkbox>
      <span>{isGridShown ? "The grid is on" : "The grid is off"}</span>
    </div>
  )
}

export { ControlledCheckbox }
