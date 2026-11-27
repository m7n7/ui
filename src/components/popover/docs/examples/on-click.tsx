import { Box, Button, Popover } from "@asd14/ui"
import type { FC } from "react"

const OnClick: FC = () => (
  <Popover
    aria-label="Shortcuts"
    trigger={<Button variant="secondary">Shortcuts</Button>}>
    <Box title="Shortcuts" titleVariant="legend" hasShadow={true}>
      <p>Ctrl+K opens the search. Esc closes it.</p>
    </Box>
  </Popover>
)

export { OnClick }
