import { NumberInput } from "@asd14/ui"
import type { FC } from "react"

const Sizes: FC = () => (
  <div className="stack-1 max-width-sm">
    <NumberInput size="sm" aria-label="Small" defaultValue={1} />
    <NumberInput aria-label="Medium" defaultValue={2} />
    <NumberInput size="lg" aria-label="Large" defaultValue={3} />
  </div>
)

export { Sizes }
