import { TextInput } from "@asd14/ui"
import type { FC } from "react"

const Sizes: FC = () => (
  <div className="stack-1 max-width-sm">
    <TextInput size="sm" aria-label="Small" placeholder="sm, 1 row" />
    <TextInput aria-label="Medium" placeholder="md, 2 rows" />
    <TextInput size="lg" aria-label="Large" placeholder="lg, 3 rows" />
  </div>
)

export { Sizes }
