import {
  Button,
  IsoWorkspace,
  SegmentedControl,
  reduceIsoWorkspace,
  toIsoWorkspaceState,
} from "@asd14/ui"
import type {
  IsoBlock,
  IsoPlane,
  IsoWorkspaceAction,
  IsoWorkspaceLabels,
} from "@asd14/ui"
import { useCallback, useState } from "react"
import type { FC } from "react"

type Language = "en" | "nl"

const PLANES: IsoPlane[] = [
  {
    id: "domain",
    name: "Product domain",
    gridColor: "var(--asd14-dark3)",
    blockColor: "var(--asd14-dark-blue)",
  },
]

const FIRST_BLOCKS: IsoBlock[] = [
  { id: "user", planeId: "domain", x: 0, y: 0 },
  { id: "order", planeId: "domain", x: 3, y: 1 },
  { id: "invoice", planeId: "domain", x: 5, y: -1 },
]

// The workspace starts with the `order` block selected, its camera on it
const FIRST_STATE = toIsoWorkspaceState(FIRST_BLOCKS, {
  selectedBlockId: "order",
  camera: { x: 3, y: 1 },
})

const LANGUAGE_OPTIONS: { value: Language; label: string }[] = [
  { value: "en", label: "EN" },
  { value: "nl", label: "NL" },
]

const LABELS: Record<Language, Partial<IsoWorkspaceLabels>> = {
  en: {},
  nl: {
    normal: "Normaal",
    edit: "Bewerken",
    switchTo: "Wissel naar",
    plane: "Vlak",
    home: "Start",
    delete: "Verwijderen",
    settings: "Instellingen",
    help: "Toetsen",
    close: "Sluiten",
  },
}

const Demo: FC = () => {
  const [blocks, setBlocks] = useState(FIRST_BLOCKS)
  const [state, setState] = useState(FIRST_STATE)
  const [language, setLanguage] = useState<Language>("en")

  // The buttons change the state with the reducer the workspace calls
  const dispatch = useCallback((action: IsoWorkspaceAction) => {
    setState(previous => reduceIsoWorkspace(previous, action))
  }, [])
  // The picker selects a block and centers the camera on it, as a middle
  // click does
  const handleSelect = useCallback(
    (blockId: string) => {
      const block = blocks.find(item => item.id === blockId)
      if (block === undefined) return

      setState(previous => {
        const withBlockSelected = reduceIsoWorkspace(previous, {
          type: "selectBlock",
          blockId,
        })
        const withBlockCentered = reduceIsoWorkspace(withBlockSelected, {
          type: "camera",
          action: { type: "setCenter", x: block.x, y: block.y, blocks },
        })

        return withBlockCentered
      })
    },
    [blocks]
  )
  const handleHome = useCallback(() => {
    dispatch({
      type: "camera",
      action: {
        type: "goHome",
        blocks,
        isSnapped: state.settings.isCameraSnapped,
      },
    })
  }, [dispatch, blocks, state.settings.isCameraSnapped])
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
      <div className="flex flex-wrap items-center gap-2">
        <SegmentedControl
          aria-label="Selected block"
          size="sm"
          options={blocks.map(block => ({ value: block.id, label: block.id }))}
          value={state.selectedBlockId}
          onChange={handleSelect}
        />
        <Button variant="secondary" size="sm" onClick={handleHome}>
          Home
        </Button>
        <SegmentedControl
          aria-label="Language"
          size="sm"
          options={LANGUAGE_OPTIONS}
          value={language}
          onChange={setLanguage}
        />
      </div>
      <IsoWorkspace
        aria-label="Demo"
        planes={PLANES}
        blocks={blocks}
        onCellClick={handleCellClick}
        onBlockDelete={handleBlockDelete}
        state={state}
        onChange={setState}
        labels={LABELS[language]}
      />
    </div>
  )
}

export { Demo }
