import { IsoWorkspace, toIsoWorkspaceState } from "@asd14/ui"
import type { IsoBlock, IsoCamera, IsoPlane } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const PLANES: IsoPlane[] = [
  {
    id: "domain",
    gridColor: "var(--asd14-dark3)",
    blockColor: "var(--asd14-dark-aqua)",
  },
]

const formatCamera = ({ x, y, zoom, angle }: IsoCamera): string =>
  `x: ${x.toFixed(2)}, y: ${y.toFixed(2)}, zoom: ${zoom.toFixed(2)}, angle: ${angle.toFixed(1)}`

const CameraAtRest: FC = () => {
  const [blocks, setBlocks] = useState<IsoBlock[]>([
    { id: "user", planeId: "domain", x: 0, y: 0 },
    { id: "order", planeId: "domain", x: 2, y: 0 },
    { id: "invoice", planeId: "domain", x: 2, y: 1 },
  ])
  const [state, setState] = useState(() => toIsoWorkspaceState(blocks))

  return (
    <div className="stack-1">
      <IsoWorkspace
        aria-label="The camera at rest"
        planes={PLANES}
        blocks={blocks}
        onCellClick={({ planeId, x, y }) => {
          setBlocks([...blocks, { id: crypto.randomUUID(), planeId, x, y }])
        }}
        onBlockDelete={id => {
          setBlocks(blocks.filter(block => block.id !== id))
        }}
        state={state}
        onChange={setState}
      />
      <p className="font-mono">camera: {formatCamera(state.camera)}</p>
    </div>
  )
}

export { CameraAtRest }
