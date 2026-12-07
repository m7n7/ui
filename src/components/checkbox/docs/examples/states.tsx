import { Checkbox, FieldGroup } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const States: FC = () => {
  const [isGridShown, setIsGridShown] = useState(false)
  const [isBaselineShown, setIsBaselineShown] = useState(true)
  const [isDisabledChecked, setIsDisabledChecked] = useState(false)
  const [isDisabledAndChecked, setIsDisabledAndChecked] = useState(true)

  return (
    <FieldGroup className="max-width-sm">
      <Checkbox isChecked={isGridShown} onChange={setIsGridShown}>
        {isGridShown ? "Grid on" : "Grid off"}
      </Checkbox>
      <Checkbox isChecked={isBaselineShown} onChange={setIsBaselineShown}>
        Baseline
      </Checkbox>
      <Checkbox
        isChecked={isDisabledChecked}
        onChange={setIsDisabledChecked}
        disabled={true}>
        Disabled
      </Checkbox>
      <Checkbox
        isChecked={isDisabledAndChecked}
        onChange={setIsDisabledAndChecked}
        disabled={true}>
        Disabled and checked
      </Checkbox>
    </FieldGroup>
  )
}

export { States }
