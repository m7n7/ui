import { Button, HomeIcon, Tooltip } from "@asd14/ui"
import type { FC } from "react"

const IconButton: FC = () => (
  <Tooltip content="Home" shortcut="0">
    <Button variant="ghost" size="icon" aria-label="Home">
      <HomeIcon />
    </Button>
  </Tooltip>
)

export { IconButton }
