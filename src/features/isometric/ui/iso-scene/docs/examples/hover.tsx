import { IsoScene, toIsoCamera, useIsoCamera } from "@asd14/ui"
import type { IsoBlock, IsoPlane } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const PLANES: IsoPlane[] = [
  {
    id: "domain",
    gridColor: "var(--asd14-dark3)",
    blockColor: "var(--asd14-dark-aqua)",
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
