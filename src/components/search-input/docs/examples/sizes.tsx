import { Field, FieldGroup, SearchInput } from "@asd14/ui"
import { useCallback, useState } from "react"
import type { ChangeEvent, FC } from "react"

const Sizes: FC = () => {
  const [small, setSmall] = useState("")
  const [medium, setMedium] = useState("")
  const [large, setLarge] = useState("")

  const handleSmallChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      setSmall(event.target.value)
    },
    []
  )

  const handleMediumChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      setMedium(event.target.value)
    },
    []
  )

  const handleLargeChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      setLarge(event.target.value)
    },
    []
  )

  return (
    <FieldGroup className="max-width-md" orientation="horizontal">
      <Field label="Small" size="sm">
        <SearchInput
          size="sm"
          placeholder="sm, 1 row"
          value={small}
          onChange={handleSmallChange}
        />
      </Field>
      <Field label="Medium">
        <SearchInput
          placeholder="md, 2 rows"
          value={medium}
          onChange={handleMediumChange}
        />
      </Field>
      <Field label="Large" size="lg">
        <SearchInput
          size="lg"
          placeholder="lg, 3 rows"
          value={large}
          onChange={handleLargeChange}
        />
      </Field>
    </FieldGroup>
  )
}

export { Sizes }
