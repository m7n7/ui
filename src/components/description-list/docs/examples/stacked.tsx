import { DescriptionList } from "@asd14/ui"
import type { FC } from "react"

const Stacked: FC = () => (
  <DescriptionList
    layout="stacked"
    items={[
      { term: "Gohu", details: "A bitmap font, 8 by 16 pixels a letter" },
      {
        term: "Box lines",
        details: ["─ horizontal", "│ vertical", "┌ corner top left"],
      },
    ]}
  />
)

export { Stacked }
