import { Powerline, PowerlineSegment } from "@mtnt/ui"
import type { FC } from "react"

const Direction: FC = () => (
  <Powerline direction="left" hasTrail={true}>
    <PowerlineSegment tone="info">12:04</PowerlineSegment>
    <PowerlineSegment tone="error">exit 1</PowerlineSegment>
  </Powerline>
)

export { Direction }
