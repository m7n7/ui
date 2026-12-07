import { TextInput } from "@asd14/ui"
import type { FC } from "react"

const StatesRow: FC = () => (
  <div className="flex gap-1">
    <TextInput aria-label="invalid" defaultValue="Person" isInvalid={true} />
    <TextInput aria-label="disabled" defaultValue="Person" disabled={true} />
    <TextInput aria-label="read-only" defaultValue="Person" readOnly={true} />
  </div>
)

export { StatesRow }
