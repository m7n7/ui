import {
  Button,
  IsoScene,
  reduceIsoCamera,
  toIsoCamera,
  useIsoCamera,
} from "@asd14/ui"
import type { IsoBlock, IsoCameraPublicAction, IsoPlane } from "@asd14/ui"
import { useCallback, useState } from "react"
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
  const [camera, setCamera] = useState(() => toIsoCamera(BLOCKS))
  const [view, cameraActions] = useIsoCamera(BLOCKS, {
    camera,
    onChange: setCamera,
  })
  const { x, y, zoom, angle } = view.camera

  const dispatch = useCallback((action: IsoCameraPublicAction) => {
    setCamera(previous => reduceIsoCamera(previous, action)) // [!code highlight]
  }, [])
  const handleZoomIn = useCallback(() => {
    dispatch({ type: "zoomBy", steps: 1, step: 0.2 })
  }, [dispatch])
  const handleZoomOut = useCallback(() => {
    dispatch({ type: "zoomBy", steps: -1, step: 0.2 })
  }, [dispatch])
  const handleTurn = useCallback(() => {
    dispatch({ type: "setAngle", angle: camera.angle + 90 })
  }, [dispatch, camera.angle])
  const handleOrigin = useCallback(() => {
    dispatch({ type: "setCenter", x: 0, y: 0, blocks: BLOCKS })
  }, [dispatch])
  const handleHome = useCallback(() => {
    dispatch({ type: "goHome", blocks: BLOCKS, isSnapped: true })
  }, [dispatch])

  return (
    <div className="stack-1">
      <div className="flex flex-wrap gap-2">
        <Button variant="secondary" size="sm" onClick={handleZoomIn}>
          Zoom in
        </Button>
        <Button variant="secondary" size="sm" onClick={handleZoomOut}>
          Zoom out
        </Button>
        <Button variant="secondary" size="sm" onClick={handleTurn}>
          Turn 90°
        </Button>
        <Button variant="secondary" size="sm" onClick={handleOrigin}>
          Origin
        </Button>
        <Button variant="secondary" size="sm" onClick={handleHome}>
          Home
        </Button>
      </div>
      <IsoScene
        aria-label="Moves"
        camera={view}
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
