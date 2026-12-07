import { FileDirectoryIcon, Powerline, PowerlineSegment } from "@mtnt/ui"
import type { FC } from "react"

const WithAnIcon: FC = () => (
  <Powerline>
    <PowerlineSegment tone="warning">
      <FileDirectoryIcon />
      gruvbox-react
    </PowerlineSegment>
  </Powerline>
)

export { WithAnIcon }
