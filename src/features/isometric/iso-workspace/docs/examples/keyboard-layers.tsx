import { IsoWorkspace, KeyBar, toIsoWorkspaceState } from "@asd14/ui"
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

const KeyboardLayers: FC = () => {
  const [blocks, setBlocks] = useState<IsoBlock[]>([
    { id: "user", planeId: "domain", x: 0, y: 0 },
    { id: "order", planeId: "domain", x: 2, y: 0 },
    { id: "invoice", planeId: "domain", x: 2, y: 1 },
  ])
  const [state, setState] = useState(() => toIsoWorkspaceState(blocks))

  return (
    <div className="stack-1">
      <IsoWorkspace
        aria-label="Keyboard layers"
        planes={PLANES}
        blocks={blocks}
        state={state}
        onChange={setState}
        onCellClick={({ planeId, x, y }) => {
          setBlocks([...blocks, { id: crypto.randomUUID(), planeId, x, y }])
        }}
        onBlockDelete={id => {
          setBlocks(blocks.filter(block => block.id !== id))
        }}
      />
      <KeyBar />
    </div>
  )
}

export { KeyboardLayers }
