import { NumberInput } from "@asd14/ui"
import type { FC } from "react"

const Disabled: FC = () => (
  <div className="max-width-sm">
    <NumberInput aria-label="Columns" defaultValue={4} disabled={true} />
  </div>
)

export { Disabled }
