import { GridBox } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const WithATitle: FC = () => {
  const [hasGrid, setHasGrid] = useState(false)

  return (
    <GridBox title="Cells" hasGrid={hasGrid} onChange={setHasGrid}>
      <pre>
        {[
          "One glyph per cell, one line per row.",
          "Check Grid to draw the cells over the text.",
        ].join("\n")}
      </pre>
    </GridBox>
  )
}

export { WithATitle }
