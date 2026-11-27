import { Button } from "@asd14/ui"
import type { FC } from "react"

const Disabled: FC = () => (
  <div className="flex flex-wrap gap-2">
    <Button disabled={true}>Solid</Button>
    <Button variant="secondary" disabled={true}>
      Secondary
    </Button>
    <Button variant="ghost" disabled={true}>
      Ghost
    </Button>
  </div>
)

export { Disabled }
