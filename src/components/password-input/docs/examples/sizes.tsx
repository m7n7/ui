import { PasswordInput } from "@asd14/ui"
import type { FC } from "react"

const Sizes: FC = () => (
  <div className="stack-1 max-width-sm">
    <PasswordInput
      size="sm"
      aria-label="Small"
      autoComplete="off"
      placeholder="sm, 1 row"
    />
    <PasswordInput
      aria-label="Medium"
      autoComplete="off"
      placeholder="md, 2 rows"
    />
    <PasswordInput
      size="lg"
      aria-label="Large"
      autoComplete="off"
      placeholder="lg, 3 rows"
    />
  </div>
)

export { Sizes }
