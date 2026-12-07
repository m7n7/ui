import { IsoScene, toIsoCamera, useIsoCamera } from "@asd14/ui"
import type { IsoPlane } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const PLANES: IsoPlane[] = [{ id: "domain", gridColor: "var(--asd14-dark3)" }]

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
