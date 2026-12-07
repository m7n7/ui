import { IsoScene, toIsoCamera, useIsoCamera } from "@mtnt/ui"
import type { IsoPlane } from "@mtnt/ui"
import { useState } from "react"
import type { FC } from "react"

const PLANES: IsoPlane[] = [{ id: "domain", gridColor: "var(--mtnt-dark3)" }]

const Scene: FC = () => {
  const [camera, setCamera] = useState(() => toIsoCamera([]))
  const [view, cameraActions] = useIsoCamera([], {
    camera,
    onChange: setCamera,
  })

  return (
    <IsoScene
      aria-label="The scene"
      camera={view}
      cameraActions={cameraActions}
      planes={PLANES}
      blocks={[]}
    />
  )
}

export { Scene }
