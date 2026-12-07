import { IsoScene, Switch, toIsoCamera, useIsoCamera } from "@asd14/ui"
import type { IsoBlock, IsoMode, IsoPlane } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const PLANES: IsoPlane[] = [
  {
    id: "domain",
    gridColor: "var(--asd14-dark3)",
    blockColor: "var(--asd14-dark-aqua)",
  },
]

const Blocks: FC = () => {
  const [blocks, setBlocks] = useState<IsoBlock[]>([
    { id: "user", planeId: "domain", x: 0, y: 0 },
    { id: "order", planeId: "domain", x: 2, y: 0 },
  ])
  const [mode, setMode] = useState<IsoMode>("edit")
  const [selectedBlockId, setSelectedBlockId] = useState<string>()
  const [camera, setCamera] = useState(() => toIsoCamera(blocks))
  const [view, cameraActions] = useIsoCamera(blocks, {
    camera,
    onChange: setCamera,
  })

  return (
    <div className="stack-1">
      <Switch
        isChecked={mode === "edit"}
        onChange={isEdit => {
          setMode(isEdit ? "edit" : "normal")
        }}>
        Edit mode
      </Switch>
      <IsoScene
        aria-label="Blocks"
        camera={view}
        cameraActions={cameraActions}
        planes={PLANES}
        blocks={blocks}
        mode={mode}
        selectedBlockId={selectedBlockId}
        onSelect={setSelectedBlockId}
        onCellClick={({ planeId, x, y }) => {
          setBlocks([...blocks, { id: crypto.randomUUID(), planeId, x, y }])
        }}
        onBlockDelete={id => {
          setBlocks(blocks.filter(block => block.id !== id))
          setSelectedBlockId(selected =>
            selected === id ? undefined : selected
          )
        }}
      />
      <p className="font-mono">
        mode: {mode}, selected: {selectedBlockId ?? "-"}
      </p>
    </div>
  )
}

export { Blocks }
