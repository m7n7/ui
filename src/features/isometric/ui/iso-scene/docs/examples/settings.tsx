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

const Settings: FC = () => {
  const [camera, setCamera] = useState(() => toIsoCamera(BLOCKS))
  const [view, cameraActions] = useIsoCamera(BLOCKS, {
    camera,
    onChange: setCamera,
  })

  return (
    <IsoScene
      aria-label="Settings"
      camera={view}
      cameraActions={cameraActions}
      planes={PLANES}
      blocks={BLOCKS}
      selectedBlockId="order"
      selectionColor="var(--mtnt-dark-orange)"
      hasOriginMarker={false}
      cameraMarkerColor="var(--mtnt-dark-blue)"
    />
  )
}

export { Settings }
