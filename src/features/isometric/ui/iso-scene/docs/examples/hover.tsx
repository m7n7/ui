import { IsoScene, toIsoCamera, useIsoCamera } from "@mtnt/ui"
import type { IsoBlock, IsoPlane } from "@mtnt/ui"
import { useState } from "react"
import type { FC } from "react"

const PLANES: IsoPlane[] = [
  {
    id: "domain",
    gridColor: "var(--mtnt-dark3)",
    blockColor: "var(--mtnt-dark-aqua)",
  },
]

const BLOCKS: IsoBlock[] = [
  { id: "user", planeId: "domain", x: 0, y: 0 },
  { id: "order", planeId: "domain", x: 2, y: 0 },
  { id: "invoice", planeId: "domain", x: 2, y: 1 },
]

const Hover: FC = () => {
  const [hoveredBlockId, setHoveredBlockId] = useState<string>()
  const [camera, setCamera] = useState(() => toIsoCamera(BLOCKS))
  const [view, cameraActions] = useIsoCamera(BLOCKS, {
    camera,
    onChange: setCamera,
  })

  return (
    <div className="stack-1">
      <IsoScene
        aria-label="Hover"
        camera={view}
        cameraActions={cameraActions}
        planes={PLANES}
        blocks={BLOCKS}
        onBlockHover={setHoveredBlockId}
      />
      <p className="font-mono">hovered: {hoveredBlockId ?? "-"}</p>
    </div>
  )
}

export { Hover }
