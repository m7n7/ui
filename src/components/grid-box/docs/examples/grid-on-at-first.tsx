import { Button, Checkbox } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const GridOnAtFirst: FC = () => {
  const [isRemembered, setIsRemembered] = useState(true)

  return (
    <div className="flex items-start gap-2">
      {/* `items-start` lines up the tops, so each height shows its rows */}
      <Button>Save</Button>
      <Button variant="secondary" size="sm">
        Discard
      </Button>
      <Checkbox isChecked={isRemembered} onChange={setIsRemembered}>
        Remember
      </Checkbox>
    </div>
  )
}

export { GridOnAtFirst }
