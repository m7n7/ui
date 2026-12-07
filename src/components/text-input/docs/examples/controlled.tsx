import { Field, TextInput } from "@asd14/ui"
import { useCallback, useState } from "react"
import type { ChangeEvent, FC } from "react"

/**
 * A TextInput the page controls, and a line under it that counts its glyphs.
 *
 * @example
 * <Controlled />
 */
const Controlled: FC = () => {
  const [name, setName] = useState("Person")

  const handleChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setName(event.currentTarget.value)
  }, [])

  return (
    <div className="stack-1 max-width-sm">
      <Field label="Class name">
        <TextInput value={name} onChange={handleChange} />
      </Field>
      <span className="font-mono">{`${name.length} glyphs, ${name.length} columns`}</span>
    </div>
  )
}

export { Controlled }
