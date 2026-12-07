import { Field, SearchInput } from "@asd14/ui"
import { useCallback, useState } from "react"
import type { ChangeEvent, FC } from "react"

const Labels: FC = () => {
  const [query, setQuery] = useState("raster")

  const handleChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value)
  }, [])

  return (
    <Field className="max-width-sm" label="Zoeken">
      <SearchInput
        labels={{ clear: "Zoekopdracht wissen" }}
        value={query}
        onChange={handleChange}
      />
    </Field>
  )
}

export { Labels }
