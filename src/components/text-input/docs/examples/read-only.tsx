import { TextInput } from "@asd14/ui"
import type { FC } from "react"

const ReadOnly: FC = () => (
  <div className="max-width-sm">
    <TextInput aria-label="Id" defaultValue="person-42" readOnly={true} />
  </div>
)

export { ReadOnly }
