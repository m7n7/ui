import {
  Button,
  IsoScene,
  reduceIsoCamera,
  toIsoCamera,
  useIsoCamera,
} from "@asd14/ui"
import type { IsoBlock, IsoPlane } from "@asd14/ui"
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

const Camera: FC = () => {
  const [camera, setCamera] = useState(() => toIsoCamera(BLOCKS))
  const [view, cameraActions] = useIsoCamera(BLOCKS, {
    camera,
    onChange: setCamera,
  }) // [!code highlight]
  const { x, y, zoom, angle } = view.camera

  const handleHome = useCallback(() => {
    setCamera(previous =>
      reduceIsoCamera(previous, {
        type: "goHome",
        blocks: BLOCKS,
        isSnapped: true,
      })
    )
  }, [])

  return (
    <div className="stack-1">
      <IsoScene
        aria-label="The camera"
        camera={view}
        cameraActions={cameraActions}
        planes={PLANES}
        blocks={BLOCKS}
      />
      <Button variant="secondary" size="sm" onClick={handleHome}>
        Home
      </Button>
      <pre>
        {`x          ${x.toFixed(2).padStart(6)}
y          ${y.toFixed(2).padStart(6)}
zoom       ${zoom.toFixed(2).padStart(6)}
angle      ${angle.toFixed(1).padStart(6)}
isEasing   ${String(view.isEasing).padStart(6)}
isDragging ${String(view.isDragging).padStart(6)}`}
      </pre>
    </div>
  )
}

export { Camera }
