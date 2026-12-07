import { EmailInput } from "@asd14/ui"
import type { FC } from "react"

const Invalid: FC = () => (
  <div className="max-width-sm">
    <EmailInput
      aria-label="Email"
      defaultValue="ada@example"
      isInvalid={true}
    />
  </div>
)

export { Invalid }
