import { IsoWorkspace, toIsoWorkspaceState } from "@asd14/ui"
import type { IsoBlock, IsoPlane, IsoPlaneSettings } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const PLANES: IsoPlane[] = [
  {
    id: "domain",
    gridColor: "var(--asd14-dark3)",
    blockColor: "var(--asd14-dark-aqua)",
  },
]

// What the settings changed in an earlier session
const SAVED_COLORS: IsoPlaneSettings[] = [
  { id: "domain", blockColor: "var(--asd14-dark-red)" },
]

const PlaneColors: FC = () => {
  const [blocks, setBlocks] = useState<IsoBlock[]>([
    { id: "user", planeId: "domain", x: 0, y: 0 },
    { id: "order", planeId: "domain", x: 2, y: 0 },
    { id: "invoice", planeId: "domain", x: 2, y: 1 },
  ])
  const [state, setState] = useState(() =>
    toIsoWorkspaceState(blocks, { settings: { planes: SAVED_COLORS } })
  )

  return (
    <div className="stack-1">
      <IsoWorkspace
        aria-label="Plane colors"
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
      <pre>{JSON.stringify(state.settings.planes, undefined, 2)}</pre>
    </div>
  )
}

export { PlaneColors }
