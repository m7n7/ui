import { Box } from "@mtnt/ui"
import { LinePlot } from "@mtnt/ui/charts"
import type { FC } from "react"

const BEFORE = [0, 3, 2, 6, 9, 7, 12, 15, 13, 18]
const AFTER = [0, 2, 0, 3, 5, 2, 6, 8, 5, 9]

const toPoints = (values: number[]) => values.map((y, x) => ({ x, y }))

const TwoLines: FC = () => (
  <Box title="Total return">
    <LinePlot
      aria-label="Total return"
      series={[
        { name: "Before costs", points: toPoints(BEFORE) },
        { name: "After costs", points: toPoints(AFTER) },
      ]}
      formatX={x => `day ${x + 1}`}
      formatY={y => `${y}bp`}
    />
  </Box>
)

export { TwoLines }
