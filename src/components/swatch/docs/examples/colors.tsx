import { Swatch } from "@mtnt/ui"
import type { FC } from "react"

const Colors: FC = () => (
  <ul>
    <li>
      <Swatch color="var(--mtnt-color-accent)" /> The accent of the theme
    </li>
    <li>
      <Swatch color="var(--mtnt-color-error)" /> The error color
    </li>
    <li>
      <Swatch color="#83a598" /> A hex value
    </li>
  </ul>
)

export { Colors }
