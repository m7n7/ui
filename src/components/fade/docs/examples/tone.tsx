import { Fade } from "@asd14/ui"
import type { FC } from "react"

const Tone: FC = () => (
  <div className="relative">
    <pre>
      {Array.from({ length: 8 }, (_, index) => `line ${index + 1}`).join("\n")}
    </pre>
    <Fade tone="accent" />
  </div>
)

export { Tone }
