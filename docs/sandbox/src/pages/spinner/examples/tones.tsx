import { Spinner } from "@asd14/ui"
import type { FC } from "react"

const Tones: FC = () => (
  <div className="flex flex-col items-start stack-1">
    <p>
      <Spinner tone="accent" /> accent
    </p>
    <p>
      <Spinner tone="success" /> success
    </p>
    <p>
      <Spinner tone="warning" /> warning
    </p>
    <p>
      <Spinner tone="error" /> error
    </p>
    <p>
      <Spinner tone="info" /> info
    </p>
    <p>
      <Spinner tone="important" /> important
    </p>
  </div>
)

export { Tones }
