import { PasswordInput } from "@asd14/ui"
import type { FC } from "react"

const Invalid: FC = () => (
  <div className="max-width-sm">
    <PasswordInput
      aria-label="Password"
      autoComplete="off"
      defaultValue="grv"
      isInvalid={true}
    />
  </div>
)

export { Invalid }
