import { TextInput } from "@asd14/ui"
import type { FC } from "react"

const Disabled: FC = () => (
  <div className="max-width-sm">
    <TextInput aria-label="Name" defaultValue="Thing" disabled={true} />
  </div>
)

export { Disabled }
