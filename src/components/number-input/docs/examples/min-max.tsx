import { NumberInput } from "@asd14/ui"
import type { FC } from "react"

const MinMax: FC = () => (
  <div className="max-width-sm">
    <NumberInput aria-label="Columns" min={1} max={12} defaultValue={4} />
  </div>
)

export { MinMax }
