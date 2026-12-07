import { Powerline, PowerlineSegment } from "@mtnt/ui"
import type { FC } from "react"

const Trail: FC = () => (
  <Powerline hasTrail={true}>
    <PowerlineSegment tone="warning">~/app</PowerlineSegment>
    <PowerlineSegment tone="success">main</PowerlineSegment>
  </Powerline>
)

export { Trail }
