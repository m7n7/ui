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
      selectionColor="var(--asd14-dark-orange)"
      hasOriginMarker={false}
      cameraMarkerColor="var(--asd14-dark-blue)"
    />
  )
}

export { Settings }
