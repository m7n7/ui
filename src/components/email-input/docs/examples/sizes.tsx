import { EmailInput } from "@asd14/ui"
import type { FC } from "react"

const Sizes: FC = () => (
  <div className="stack-1 max-width-sm">
    <EmailInput size="sm" aria-label="Small" placeholder="sm@example.com" />
    <EmailInput aria-label="Medium" placeholder="md@example.com" />
    <EmailInput size="lg" aria-label="Large" placeholder="lg@example.com" />
  </div>
)

export { Sizes }
