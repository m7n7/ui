import { Button, Checkbox } from "@asd14/ui"
import type { FC } from "react"

const GridOnAtFirst: FC = () => (
  <div className="flex items-start gap-2">
    {/* `items-start` lines up the tops, so each height shows its rows */}
    <Button>Save</Button>
    <Button variant="secondary" size="sm">
      Discard
    </Button>
    <Checkbox defaultIsChecked={true}>Remember</Checkbox>
  </div>
)

export { GridOnAtFirst }
