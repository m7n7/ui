import { Field, SearchInput } from "@asd14/ui"
import { useCallback, useState } from "react"
import type { ChangeEvent, FC } from "react"

const PAGES = ["Box", "Button", "Grid", "GridBox", "Table", "Tabs"]

const Controlled: FC = () => {
  const [query, setQuery] = useState("gr")
  const matches = PAGES.filter(page =>
    page.toLowerCase().includes(query.toLowerCase())
  )

  const handleChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value)
  }, [])

  return (
    <Field
      className="max-width-sm"
      label="Search pages"
      description={matches.join(", ") || "No match"}>
      <SearchInput placeholder="Search" value={query} onChange={handleChange} />
    </Field>
  )
}

export { Controlled }
