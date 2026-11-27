import { ReadMore } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const Controlled: FC = () => {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <div className="stack-1">
      <ReadMore isExpanded={isExpanded} onChange={setIsExpanded}>
        <p>
          The kit lays out every element on a grid of cells, 8 pixels wide and
          16 pixels high. A glyph of the text font fills one cell, and a line of
          text fills one row. Spaces, sizes and borders are whole cells, so the
          edges of a button, a box and a table line up. A theme sets the colors,
          and a color scheme switches between its dark and light palettes.
        </p>
      </ReadMore>
      <span>{isExpanded ? "Shown in full" : "Cut at 3 lines"}</span>
    </div>
  )
}

export { Controlled }
