import { Box } from "@asd14/ui"
import type { FC } from "react"

const Shadow: FC = () => (
  <div className="grid grid-cols-2 gap-2">
    <Box title="Shadow" titleVariant="legend" hasShadow={true}>
      <p>The grid has 80 columns.</p>
    </Box>
    <Box title="Shadow" hasShadow={true}>
      <p>The grid has 80 columns.</p>
    </Box>
  </div>
)

export { Shadow }
