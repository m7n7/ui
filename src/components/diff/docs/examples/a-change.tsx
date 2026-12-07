import { Diff } from "@asd14/ui"
import type { FC } from "react"

const AChange: FC = () => (
  <p>
    <Diff
      before="The kit draws every part on a grid of 8×16 cells"
      after="The kit draws on an 8×16 cell grid"
    />
  </p>
)

export { AChange }
