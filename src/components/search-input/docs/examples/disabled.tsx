import { SearchInput } from "@asd14/ui"
import type { FC } from "react"

const Disabled: FC = () => (
  <div className="max-width-sm">
    <SearchInput aria-label="Search" defaultValue="grid" disabled={true} />
  </div>
)

export { Disabled }
