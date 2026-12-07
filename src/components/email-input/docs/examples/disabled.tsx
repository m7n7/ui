import { EmailInput } from "@asd14/ui"
import type { FC } from "react"

const Disabled: FC = () => (
  <div className="max-width-sm">
    <EmailInput
      aria-label="Email"
      defaultValue="ada@example.com"
      disabled={true}
    />
  </div>
)

export { Disabled }
