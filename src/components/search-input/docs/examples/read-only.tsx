import { Field, SearchInput } from "@asd14/ui"
import { useCallback, useState } from "react"
import type { ChangeEvent, FC } from "react"

const ReadOnly: FC = () => {
  const [query, setQuery] = useState("grid")

  const handleChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value)
  }, [])

  return (
    <Field className="max-width-sm" label="Search">
      <SearchInput readOnly={true} value={query} onChange={handleChange} />
    </Field>
  )
}

export { ReadOnly }
