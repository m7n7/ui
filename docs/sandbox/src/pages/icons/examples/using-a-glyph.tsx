import { glyphs } from "@asd14/ui/glyphs"
import type { FC } from "react"

const UsingAGlyph: FC = () => (
  <p className="font-mono">
    <span aria-hidden="true">{glyphs.navigation.triangleRight}</span> Next
  </p>
)

export { UsingAGlyph }
