import { Button, IsoWorkspace, SegmentedControl } from "@asd14/ui"
import type {
  IsoBlock,
  IsoPlane,
  IsoWorkspaceActions,
  IsoWorkspaceLabels,
} from "@asd14/ui"
import { useRef, useState } from "react"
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

// The workspace starts with its camera on the `order` block
const DEFAULT_STATE = { camera: { x: 3, y: 1, zoom: 1, angle: 0 } }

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
  const [selectedBlockId, setSelectedBlockId] = useState<string | undefined>(
    "order"
  )
  const [language, setLanguage] = useState<Language>("en")
  const actionsRef = useRef<IsoWorkspaceActions>(null)

  return (
    <div className="stack-1">
      <div className="flex flex-wrap items-center gap-2">
        {blocks.map(block => (
          <Button
            key={block.id}
            variant={block.id === selectedBlockId ? "solid" : "secondary"}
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
            actionsRef.current?.goHome()
          }}>
          Home
        </Button>
        <SegmentedControl
          aria-label="Language"
          size="sm"
          options={[
            { value: "en", label: "EN" },
            { value: "nl", label: "NL" },
          ]}
          value={language}
          onChange={setLanguage}
        />
      </div>
      <IsoWorkspace
        aria-label="Demo"
        planes={PLANES}
        blocks={blocks}
        // The id shows on a button, so the cell names a new block
        onCellClick={({ planeId, x, y }) => {
          setBlocks([...blocks, { id: `${x},${y}`, planeId, x, y }])
        }}
        onBlockDelete={id => {
          setBlocks(blocks.filter(block => block.id !== id))
        }}
        defaultState={DEFAULT_STATE}
        state={{ selectedBlockId }}
        onStateChange={state => {
          setSelectedBlockId(state.selectedBlockId)
        }}
        actionsRef={actionsRef}
        labels={LABELS[language]}
      />
    </div>
  )
}

export { Demo }
