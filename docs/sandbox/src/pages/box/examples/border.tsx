import { Box } from "@asd14/ui"
import type { FC } from "react"

const Border: FC = () => (
  <div className="grid grid-cols-2 gap-2">
    <Box title="Border" titleVariant="legend">
      <p>The grid has 80 columns.</p>
    </Box>
    <Box title="No border" titleVariant="legend" hasBorder={false}>
      <p>The grid has 80 columns.</p>
    </Box>
  </div>
)

export { Border }
