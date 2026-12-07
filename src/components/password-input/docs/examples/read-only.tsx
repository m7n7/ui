import { PasswordInput } from "@asd14/ui"
import type { FC } from "react"

const ReadOnly: FC = () => (
  <div className="max-width-sm">
    <PasswordInput
      aria-label="Password"
      autoComplete="off"
      defaultValue="gruvbox"
      readOnly={true}
    />
  </div>
)

export { ReadOnly }
