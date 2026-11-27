import { Box, Button } from "@asd14/ui"
import type { FC } from "react"

const Toolbar: FC = () => (
  <Box
    title="save.tsx"
    titleVariant="legend"
    toolbar={
      <Button variant="ghost" size="inline">
        Copy
      </Button>
    }>
    <p>The grid has 80 columns.</p>
  </Box>
)

export { Toolbar }
