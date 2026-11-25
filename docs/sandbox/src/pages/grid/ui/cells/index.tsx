import { icons } from "@asd14/ui/icons"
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
      icons.lines.cornerTopLeft +
        icons.lines.horizontal.repeat(6) +
        icons.lines.cornerTopRight,
      `${icons.lines.vertical} cell ${icons.lines.vertical}`,
      icons.lines.cornerBottomLeft +
        icons.lines.horizontal.repeat(6) +
        icons.lines.cornerBottomRight,
    ].join("\n")}
  </pre>
)

export { Cells }
