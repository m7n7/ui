import { IsoScene, useIsoCamera } from "@asd14/ui"
import type { IsoPlane } from "@asd14/ui"
import type { FC } from "react"

const PLANES: IsoPlane[] = [{ id: "domain", gridColor: "var(--asd14-dark3)" }]

const Scene: FC = () => {
  const [camera, cameraActions] = useIsoCamera([])

  return (
    <IsoScene
      aria-label="The scene"
      camera={camera}
      cameraActions={cameraActions}
      planes={PLANES}
      blocks={[]}
    />
  )
}

export { Scene }
