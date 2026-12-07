import { Button, IsoWorkspace } from "@asd14/ui"
import type { IsoBlock, IsoPlane, IsoWorkspaceActions } from "@asd14/ui"
import { useRef, useState } from "react"
import type { FC } from "react"

const PLANES: IsoPlane[] = [
  {
    id: "domain",
    gridColor: "var(--asd14-dark3)",
    blockColor: "var(--asd14-dark-blue)",
  },
]

const Actions: FC = () => {
  const [blocks, setBlocks] = useState<IsoBlock[]>([
    { id: "user", planeId: "domain", x: 0, y: 0 },
    { id: "order", planeId: "domain", x: 4, y: 1 },
    { id: "invoice", planeId: "domain", x: 6, y: -2 },
  ])
  const [selectedBlockId, setSelectedBlockId] = useState<string>()
  const actionsRef = useRef<IsoWorkspaceActions>(null)

  return (
    <div className="stack-1">
      <div className="flex flex-wrap gap-2">
        {blocks.map(block => (
          <Button
            key={block.id}
            variant="secondary"
            size="sm"
            onClick={() => {
              actionsRef.current?.selectBlock(block.id)
            }}>
            {block.id}
          </Button>
        ))}
        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            actionsRef.current?.centerOnCell({ x: 0, y: 0 })
          }}>
          Origin
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            actionsRef.current?.goHome()
          }}>
          Home
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            actionsRef.current?.zoomTo(2)
          }}>
          200%
        </Button>
      </div>
      <IsoWorkspace
        aria-label="Actions"
        planes={PLANES}
        blocks={blocks}
        // The id shows on a button, so the cell names a new block
        onCellClick={({ planeId, x, y }) => {
          setBlocks([...blocks, { id: `${x},${y}`, planeId, x, y }])
        }}
        onBlockDelete={id => {
          setBlocks(blocks.filter(block => block.id !== id))
        }}
        actionsRef={actionsRef}
        onStateChange={state => {
          setSelectedBlockId(state.selectedBlockId)
        }}
      />
      <p className="font-mono">selected: {selectedBlockId ?? "-"}</p>
    </div>
  )
}

export { Actions }
