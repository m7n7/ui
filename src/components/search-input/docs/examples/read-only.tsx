import { SearchInput } from "@asd14/ui"
import type { FC } from "react"

const ReadOnly: FC = () => (
  <div className="max-width-sm">
    <SearchInput aria-label="Search" defaultValue="grid" readOnly={true} />
  </div>
)

export { ReadOnly }
