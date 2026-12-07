import { Box, Button, GridBox, Overlay } from "@mtnt/ui"
import { useState } from "react"
import type { FC } from "react"

const PassThrough: FC = () => {
  const [count, setCount] = useState(0)
  const [hasGrid, setHasGrid] = useState(false)

  return (
    <GridBox hasGrid={hasGrid} onChange={setHasGrid}>
      <div
        className="relative flex items-center"
        // eslint-disable-next-line react/forbid-dom-props -- the parent sets the height the overlay covers
        style={{ height: "calc(7 * var(--mtnt-unit-row))" }}>
        <Button
          className="flex-1"
          size="lg"
          onClick={() => {
            setCount(count + 1)
          }}>
          Clicked {count} times
        </Button>
        <Overlay placement="left">
          <Box>Overlay</Box>
        </Overlay>
      </div>
    </GridBox>
  )
}

export { PassThrough }
