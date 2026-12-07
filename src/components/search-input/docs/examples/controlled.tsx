import { SearchInput } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const PAGES = ["Box", "Button", "Grid", "GridBox", "Table", "Tabs"]

const Controlled: FC = () => {
  const [query, setQuery] = useState("gr")
  const matches = PAGES.filter(page =>
    page.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="stack-1 max-width-sm font-mono">
      <SearchInput
        aria-label="Search pages"
        placeholder="Search"
        value={query}
        onChange={event => {
          setQuery(event.target.value)
        }}
      />
      <span>{matches.join(", ") || "No match"}</span>
    </div>
  )
}

export { Controlled }
