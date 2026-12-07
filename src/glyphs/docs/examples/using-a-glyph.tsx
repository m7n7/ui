import { GLYPHS } from "@mtnt/ui/glyphs"
import type { FC } from "react"

const UsingAGlyph: FC = () => (
  <p className="font-mono">
    <span aria-hidden="true">{GLYPHS.navigation.triangleRight}</span> Next
  </p>
)

export { UsingAGlyph }
