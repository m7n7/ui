import { Field, SearchInput } from "@asd14/ui"
import { useCallback, useState } from "react"
import type { ChangeEvent, FC } from "react"

const Clear: FC = () => {
  const [query, setQuery] = useState("grid")

  const handleChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value)
  }, [])

  return (
    <Field className="max-width-sm" label="Search pages">
      <SearchInput value={query} onChange={handleChange} />
    </Field>
  )
}

export { Clear }
