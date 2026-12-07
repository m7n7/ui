import { NumberInput } from "@asd14/ui"
import type { FC } from "react"

const ReadOnly: FC = () => (
  <div className="max-width-sm">
    <NumberInput aria-label="Columns" defaultValue={4} readOnly={true} />
  </div>
)

export { ReadOnly }
