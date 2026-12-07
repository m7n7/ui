import { Box, Button, Popover } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const OnClick: FC = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Popover
      isOpen={isOpen}
      onChange={setIsOpen}
      aria-label="Shortcuts"
      trigger={<Button variant="secondary">Shortcuts</Button>}>
      <Box title="Shortcuts" titleVariant="legend" hasShadow={true}>
        <p>Ctrl+K opens the search. Esc closes it.</p>
      </Box>
    </Popover>
  )
}

export { OnClick }
