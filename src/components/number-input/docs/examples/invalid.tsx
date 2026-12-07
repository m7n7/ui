import { NumberInput } from "@asd14/ui"
import type { FC } from "react"

const Invalid: FC = () => (
  <div className="max-width-sm">
    <NumberInput aria-label="Columns" defaultValue={13} isInvalid={true} />
  </div>
)

export { Invalid }
