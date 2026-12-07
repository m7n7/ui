import { SearchInput } from "@asd14/ui"
import type { FC } from "react"

const Clear: FC = () => (
  <div className="max-width-sm">
    <SearchInput aria-label="Search pages" defaultValue="grid" />
  </div>
)

export { Clear }
