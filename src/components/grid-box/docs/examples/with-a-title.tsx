import { GridBox } from "@asd14/ui"
import type { FC } from "react"

const WithATitle: FC = () => (
  <GridBox title="Cells">
    <pre>
      {[
        "One glyph per cell, one line per row.",
        "Check Grid to draw the cells over the text.",
      ].join("\n")}
    </pre>
  </GridBox>
)

export { WithATitle }
