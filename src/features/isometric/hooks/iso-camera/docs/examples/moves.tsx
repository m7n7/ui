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

const Moves: FC = () => {
  const [camera, cameraActions] = useIsoCamera(BLOCKS)
  const { x, y, zoom, angle } = camera.camera

  return (
    <div className="stack-1">
      <div className="flex flex-wrap gap-2">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            cameraActions.zoomBy(1) // [!code highlight]
          }}>
          Zoom in
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            cameraActions.zoomBy(-1) // [!code highlight]
          }}>
          Zoom out
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            cameraActions.easeTo({ angle: angle + 90 }) // [!code highlight]
          }}>
          Turn 90°
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            cameraActions.easeTo({ x: 0, y: 0 }, { duration: 250 }) // [!code highlight]
          }}>
          Origin
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            cameraActions.goHome() // [!code highlight]
          }}>
          Home
        </Button>
      </div>
      <IsoScene
        aria-label="Moves"
        camera={camera}
        cameraActions={cameraActions}
        planes={PLANES}
        blocks={BLOCKS}
      />
      <pre>
        {`x     ${x.toFixed(2).padStart(6)}
y     ${y.toFixed(2).padStart(6)}
zoom  ${zoom.toFixed(2).padStart(6)}
angle ${angle.toFixed(1).padStart(6)}`}
      </pre>
    </div>
  )
}

export { Moves }
