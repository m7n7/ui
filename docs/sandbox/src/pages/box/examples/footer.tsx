import { Box } from "@asd14/ui"
import type { FC } from "react"

const Footer: FC = () => (
  <div className="grid grid-cols-2 gap-2">
    <Box
      title="Sign in"
      titleVariant="legend"
      footer={
        <>
          <a href="#reset">Reset</a>
          <a href="#register">Register</a>
        </>
      }>
      <p>With a border.</p>
    </Box>
    <Box
      title="Sign in"
      footer={
        <>
          <a href="#reset">Reset</a>
          <a href="#register">Register</a>
        </>
      }>
      <p>Without one.</p>
    </Box>
  </div>
)

export { Footer }
