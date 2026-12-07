import { Button, IsoScene, useIsoCamera } from "@asd14/ui"
import type { IsoBlock, IsoPlane } from "@asd14/ui"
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

const CustomCamera: FC = () => {
  const [camera, cameraActions] = useIsoCamera(BLOCKS, {
    defaultCamera: { zoom: 2 }, // [!code highlight]
    isSnapped: false, // [!code highlight]
    zoomStep: 0.5, // [!code highlight]
    angleStep: 45, // [!code highlight]
  })
  const { x, y, zoom, angle } = camera.camera

  return (
    <div className="stack-1">
      <IsoScene
        aria-label="Props"
        camera={camera}
        cameraActions={cameraActions}
        planes={PLANES}
        blocks={BLOCKS}
      />
      <Button
        variant="secondary"
        size="sm"
        onClick={() => {
          cameraActions.goHome()
        }}>
        Home
      </Button>
      <pre>
        {`x     ${x.toFixed(2).padStart(6)}
y     ${y.toFixed(2).padStart(6)}
zoom  ${zoom.toFixed(2).padStart(6)}
angle ${angle.toFixed(1).padStart(6)}`}
      </pre>
    </div>
  )
}

export { CustomCamera }
