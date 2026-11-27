import { Box } from "@asd14/ui"
import type { FC } from "react"

const Tone: FC = () => (
  <div className="grid grid-cols-2 gap-2">
    <Box title="Danger zone" titleVariant="legend" tone="error">
      <p>Delete the project and its files.</p>
    </Box>
    <Box title="Saved" titleVariant="reverse" tone="success">
      <p>Every change is on disk.</p>
    </Box>
  </div>
)

export { Tone }
