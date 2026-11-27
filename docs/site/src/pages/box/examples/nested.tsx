import { Box } from "@asd14/ui"
import type { FC } from "react"

const Nested: FC = () => (
  <Box title="Outer" titleVariant="legend">
    <div className="grid grid-cols-2 gap-2">
      <Box title="Inner legend" titleVariant="legend">
        <p>No frame of its own.</p>
      </Box>
      <Box title="Inner bar">
        <p>The fill marks it.</p>
      </Box>
    </div>
  </Box>
)

export { Nested }
