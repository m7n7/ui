import { Input, Label } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

/**
 * An Input the page controls, and a line under it that counts its glyphs.
 *
 * @example
 * <ControlledInput />
 */
const ControlledInput: FC = () => {
  const [name, setName] = useState("Person")

  return (
    <div className="stack-1 max-width-sm font-mono">
      <div>
        <Label htmlFor="input-controlled-name">Class name</Label>
        <Input
          id="input-controlled-name"
          value={name}
          onChange={event => {
            setName(event.target.value)
          }}
        />
      </div>
      <span>{`${name.length} glyphs, ${name.length} columns`}</span>
    </div>
  )
}

export { ControlledInput }
