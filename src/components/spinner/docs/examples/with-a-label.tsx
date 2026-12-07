import { Spinner } from "@mtnt/ui"
import type { FC } from "react"

const WithALabel: FC = () => (
  <p>
    <Spinner aria-label="Loading the definition" /> Loading…
  </p>
)

export { WithALabel }
