import { Box } from "@asd14/ui"
import type { FC } from "react"

const ClassNames: FC = () => (
  <div className="flex items-start gap-2">
    <Box title="Default">One cell of padding</Box>
    <Box title="No padding" classNames={{ header: "p-0", body: "p-0" }}>
      No padding
    </Box>
  </div>
)

export { ClassNames }
