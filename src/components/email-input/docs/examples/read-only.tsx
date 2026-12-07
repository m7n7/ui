import { EmailInput } from "@asd14/ui"
import type { FC } from "react"

const ReadOnly: FC = () => (
  <div className="max-width-sm">
    <EmailInput
      aria-label="Email"
      defaultValue="ada@example.com"
      readOnly={true}
    />
  </div>
)

export { ReadOnly }
