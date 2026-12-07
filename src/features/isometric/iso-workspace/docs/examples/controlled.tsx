import { Button, IsoWorkspace } from "@asd14/ui"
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

const Controlled: FC = () => {
  const [blocks, setBlocks] = useState<IsoBlock[]>([
    { id: "user", planeId: "domain", x: 0, y: 0 },
    { id: "order", planeId: "domain", x: 2, y: 0 },
    { id: "invoice", planeId: "domain", x: 2, y: 1 },
  ])
  const [selectedBlockId, setSelectedBlockId] = useState<string | undefined>(
    "order"
  )

  return (
    <div className="stack-1">
      <div className="flex flex-wrap gap-2">
        {blocks.map(block => (
          <Button
            key={block.id}
            variant={block.id === selectedBlockId ? "solid" : "secondary"}
            size="sm"
            onClick={() => {
              setSelectedBlockId(block.id)
            }}>
            {block.id}
          </Button>
        ))}
      </div>
      <IsoWorkspace
        aria-label="Controlled"
        planes={PLANES}
        blocks={blocks}
        // The id shows on a button, so the cell names a new block
        onCellClick={({ planeId, x, y }) => {
          setBlocks([...blocks, { id: `${x},${y}`, planeId, x, y }])
        }}
        onBlockDelete={id => {
          setBlocks(blocks.filter(block => block.id !== id))
        }}
        state={{ selectedBlockId }}
        onStateChange={state => {
          setSelectedBlockId(state.selectedBlockId)
        }}
      />
    </div>
  )
}

export { Controlled }
