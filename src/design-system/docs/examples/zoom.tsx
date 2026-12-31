import { Box, Button, SegmentedControl } from "@mtnt/ui"
import { useState } from "react"
import type { FC } from "react"

const ZOOMS = ["50", "75", "100", "125", "150"] as const

const Zoom: FC = () => {
  const [zoom, setZoom] = useState("75")

  return (
    <div className="stack-1">
      <SegmentedControl
        aria-label="Zoom"
        options={ZOOMS.map(value => ({
          value,
          label: `${value}%`,
          icon: value,
        }))}
        value={zoom}
        onChange={setZoom}
      />
      <div data-mtnt-zoom={zoom}>
        <Box title="quotes" titleVariant="tab">
          <p>71 trades, from 2025-11-20 to 2026-11-13.</p>
          <Button>Run</Button>
        </Box>
      </div>
    </div>
  )
}

export { Zoom }
