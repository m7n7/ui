import { IsoWorkspace, toIsoWorkspaceState } from "@mtnt/ui"
import type { IsoBlock, IsoPlane } from "@mtnt/ui"
import { useState } from "react"
import type { FC } from "react"

const PLANES: IsoPlane[] = [
  {
    id: "domain",
    name: "Product domain",
    gridColor: "var(--mtnt-dark3)",
    blockColor: "var(--mtnt-dark-aqua)",
  },
]

const Workspace: FC = () => {
  const [blocks, setBlocks] = useState<IsoBlock[]>([
    { id: "user", planeId: "domain", x: 0, y: 0 },
    { id: "order", planeId: "domain", x: 2, y: 0 },
    { id: "invoice", planeId: "domain", x: 2, y: 1 },
  ])
  const [state, setState] = useState(() => toIsoWorkspaceState(blocks))

  return (
    <IsoWorkspace
      aria-label="The workspace"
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
  )
}

export { Workspace }
