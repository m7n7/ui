import { glyphs } from "@asd14/ui/glyphs"
import type { FC } from "react"

/**
 * A text that shows the cells: one glyph per cell, one line per row, and a box
 * drawn with line glyphs.
 *
 * @example
 * <Cells />
 */
const Cells: FC = () => (
  <pre>
    {[
      "One glyph per cell, one line per row.",
      "A cell is 8px wide and 16px high.",
      "",
      glyphs.lines.cornerTopLeft +
        glyphs.lines.horizontal.repeat(6) +
        glyphs.lines.cornerTopRight,
      `${glyphs.lines.vertical} cell ${glyphs.lines.vertical}`,
      glyphs.lines.cornerBottomLeft +
        glyphs.lines.horizontal.repeat(6) +
        glyphs.lines.cornerBottomRight,
    ].join("\n")}
  </pre>
)

export { Cells }
