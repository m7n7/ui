import {
  Button,
  IsoWorkspace,
  SegmentedControl,
  reduceIsoWorkspace,
  toIsoWorkspaceState,
} from "@asd14/ui"
import type { IsoBlock, IsoPlane, IsoWorkspaceAction } from "@asd14/ui"
import { useCallback, useState } from "react"
import type { FC } from "react"

const PLANES: IsoPlane[] = [
  {
    id: "domain",
    gridColor: "var(--asd14-dark3)",
    blockColor: "var(--asd14-dark-blue)",
  },
]

const BLOCKS: IsoBlock[] = [
  { id: "user", planeId: "domain", x: 0, y: 0 },
  { id: "order", planeId: "domain", x: 4, y: 1 },
  { id: "invoice", planeId: "domain", x: 6, y: -2 },
]

const BLOCK_OPTIONS = BLOCKS.map(block => ({
  value: block.id,
  label: block.id,
}))

const Actions: FC = () => {
  const [state, setState] = useState(() => toIsoWorkspaceState(BLOCKS))

  // Every action goes through the reducer the workspace calls
  const dispatch = useCallback((action: IsoWorkspaceAction) => {
    setState(previous => reduceIsoWorkspace(previous, action))
  }, [])

  // Two actions, one state: the app folds them as the workspace does on a
  // middle click
  const handleCenterOnBlock = useCallback((blockId: string) => {
    const block = BLOCKS.find(item => item.id === blockId)
    if (block === undefined) return

    setState(previous => {
      const withBlockSelected = reduceIsoWorkspace(previous, {
        type: "selectBlock",
        blockId,
      })
      const withBlockCentered = reduceIsoWorkspace(withBlockSelected, {
        type: "camera",
        action: { type: "setCenter", x: block.x, y: block.y, blocks: BLOCKS },
      })

      return withBlockCentered
    })
  }, [])
  const handleOrigin = useCallback(() => {
    dispatch({
      type: "camera",
      action: { type: "setCenter", x: 0, y: 0, blocks: BLOCKS },
    })
  }, [dispatch])
  const handleHome = useCallback(() => {
    dispatch({
      type: "camera",
      action: {
        type: "goHome",
        blocks: BLOCKS,
        isSnapped: state.settings.isCameraSnapped,
      },
    })
  }, [dispatch, state.settings.isCameraSnapped])
  const handleZoom = useCallback(() => {
    dispatch({ type: "camera", action: { type: "setZoom", zoom: 2 } })
  }, [dispatch])

  return (
    <div className="stack-1">
      <div className="flex flex-wrap items-center gap-2">
        <SegmentedControl
          aria-label="Center on block"
          size="sm"
          options={BLOCK_OPTIONS}
          value={state.selectedBlockId}
          onChange={handleCenterOnBlock}
        />
        <Button variant="secondary" size="sm" onClick={handleOrigin}>
          Origin
        </Button>
        <Button variant="secondary" size="sm" onClick={handleHome}>
          Home
        </Button>
        <Button variant="secondary" size="sm" onClick={handleZoom}>
          200%
        </Button>
      </div>
      <IsoWorkspace
        aria-label="Actions"
        planes={PLANES}
        blocks={BLOCKS}
        state={state}
        onChange={setState}
      />
      <p className="font-mono">selected: {state.selectedBlockId ?? "-"}</p>
    </div>
  )
}

export { Actions }
