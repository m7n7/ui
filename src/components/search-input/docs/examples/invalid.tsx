import { SearchInput } from "@asd14/ui"
import type { FC } from "react"

const Invalid: FC = () => (
  <div className="max-width-sm">
    <SearchInput aria-label="Pattern" defaultValue="[a-" isInvalid={true} />
  </div>
)

export { Invalid }
