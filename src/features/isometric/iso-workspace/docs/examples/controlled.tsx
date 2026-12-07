import {
  IsoWorkspace,
  SegmentedControl,
  reduceIsoWorkspace,
  toIsoWorkspaceState,
} from "@asd14/ui"
import type { IsoBlock, IsoCamera, IsoPlane } from "@asd14/ui"
import { useCallback, useState } from "react"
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

const Controlled: FC = () => {
  const [blocks, setBlocks] = useState<IsoBlock[]>([
    { id: "user", planeId: "domain", x: 0, y: 0 },
    { id: "order", planeId: "domain", x: 2, y: 0 },
    { id: "invoice", planeId: "domain", x: 2, y: 1 },
  ])
  const [state, setState] = useState(() =>
    toIsoWorkspaceState(blocks, { selectedBlockId: "order" })
  )

  // The app changes the state with the reducer the workspace calls
  const handleSelect = useCallback((blockId: string) => {
    setState(previous =>
      reduceIsoWorkspace(previous, { type: "selectBlock", blockId })
    )
  }, [])
  // The id shows in the picker, so the cell names a new block
  const handleCellClick = useCallback(
    ({ planeId, x, y }: { planeId: string; x: number; y: number }) => {
      setBlocks(previous => [...previous, { id: `${x},${y}`, planeId, x, y }])
    },
    []
  )
  const handleBlockDelete = useCallback((id: string) => {
    setBlocks(previous => previous.filter(block => block.id !== id))
  }, [])

  return (
    <div className="stack-1">
      <SegmentedControl
        aria-label="Selected block"
        size="sm"
        options={blocks.map(block => ({ value: block.id, label: block.id }))}
        value={state.selectedBlockId}
        onChange={handleSelect}
      />
      <IsoWorkspace
        aria-label="Controlled"
        planes={PLANES}
        blocks={blocks}
        onCellClick={handleCellClick}
        onBlockDelete={handleBlockDelete}
        state={state}
        onChange={setState}
      />
      <p className="font-mono">
        mode: {state.mode}, selected: {state.selectedBlockId ?? "-"}, camera:{" "}
        {formatCamera(state.camera)}
      </p>
    </div>
  )
}

export { Controlled }
