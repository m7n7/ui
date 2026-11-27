import { Powerline, PowerlineSegment } from "@asd14/ui"
import type { FC } from "react"

const Tones: FC = () => (
  <Powerline>
    <PowerlineSegment>~/app</PowerlineSegment>
    <PowerlineSegment tone="success">main</PowerlineSegment>
    <PowerlineSegment tone="info">v24.11.0</PowerlineSegment>
  </Powerline>
)

export { Tones }
