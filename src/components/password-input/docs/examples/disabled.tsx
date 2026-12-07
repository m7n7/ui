import { PasswordInput } from "@asd14/ui"
import type { FC } from "react"

const Disabled: FC = () => (
  <div className="max-width-sm">
    <PasswordInput
      aria-label="Password"
      autoComplete="off"
      defaultValue="gruvbox"
      disabled={true}
    />
  </div>
)

export { Disabled }
