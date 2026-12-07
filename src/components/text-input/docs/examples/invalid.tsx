import { TextInput } from "@asd14/ui"
import type { FC } from "react"

const Invalid: FC = () => (
  <div className="max-width-sm">
    <TextInput aria-label="Version" defaultValue="1.0" isInvalid={true} />
  </div>
)

export { Invalid }
