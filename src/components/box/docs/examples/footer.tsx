import { Box, Button } from "@asd14/ui"
import type { FC } from "react"

const Footer: FC = () => (
  <div className="grid grid-cols-2 gap-2">
    <Box
      title="Sign in"
      titleVariant="legend"
      footer={
        <>
          <Button variant="link" size="inline">
            Reset
          </Button>
          <Button variant="link" size="inline">
            Register
          </Button>
        </>
      }>
      <p>With a border.</p>
    </Box>
    <Box
      title="Sign in"
      footer={
        <>
          <Button variant="link" size="inline">
            Reset
          </Button>
          <Button variant="link" size="inline">
            Register
          </Button>
        </>
      }>
      <p>Without one.</p>
    </Box>
  </div>
)

export { Footer }
