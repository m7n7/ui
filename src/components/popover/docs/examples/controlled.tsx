import { Box, Button, Popover } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const Controlled: FC = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Popover
      aria-label="Delete"
      isOpen={isOpen}
      onChange={setIsOpen}
      trigger={<Button variant="secondary">Delete</Button>}>
      <Box title="Delete the class?" titleVariant="legend" hasShadow={true}>
        <Button
          tone="error"
          onClick={() => {
            setIsOpen(false)
          }}>
          Delete
        </Button>
      </Box>
    </Popover>
  )
}

export { Controlled }
