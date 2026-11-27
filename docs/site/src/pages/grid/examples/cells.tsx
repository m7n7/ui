import { GLYPHS } from "@asd14/ui/glyphs"
import type { FC } from "react"

const Cells: FC = () => (
  <pre>
    {[
      "One glyph per cell, one line per row.",
      "A cell is 8px wide and 16px high.",
      "",
      GLYPHS.lines.cornerTopLeft +
        GLYPHS.lines.horizontal.repeat(6) +
        GLYPHS.lines.cornerTopRight,
      `${GLYPHS.lines.vertical} cell ${GLYPHS.lines.vertical}`,
      GLYPHS.lines.cornerBottomLeft +
        GLYPHS.lines.horizontal.repeat(6) +
        GLYPHS.lines.cornerBottomRight,
    ].join("\n")}
  </pre>
)

export { Cells }
