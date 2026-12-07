import { Box, GridBox, Overlay } from "@asd14/ui"
import type { OverlayPlacement } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const PLACEMENTS: OverlayPlacement[] = [
  "top-left",
  "top",
  "top-right",
  "left",
  "center",
  "right",
  "bottom-left",
  "bottom",
  "bottom-right",
]

const Placement: FC = () => {
  const [hasGrid, setHasGrid] = useState(true)

  return (
    <GridBox hasGrid={hasGrid} onChange={setHasGrid}>
      <div
        className="relative"
        // eslint-disable-next-line react/forbid-dom-props -- the parent sets the height the overlays cover
        style={{ height: "calc(13 * var(--asd14-unit-row))" }}>
        {PLACEMENTS.map(placement => (
          <Overlay key={placement} placement={placement}>
            <Box>{placement}</Box>
          </Overlay>
        ))}
      </div>
    </GridBox>
  )
}

export { Placement }
