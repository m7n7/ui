import { Field, SearchInput } from "@asd14/ui"
import { useCallback, useState } from "react"
import type { ChangeEvent, FC } from "react"

const Invalid: FC = () => {
  const [query, setQuery] = useState("[a-")

  const handleChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value)
  }, [])

  return (
    <Field className="max-width-sm" label="Pattern">
      <SearchInput isInvalid={true} value={query} onChange={handleChange} />
    </Field>
  )
}

export { Invalid }
