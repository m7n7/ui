import { IsoWorkspace, toIsoWorkspaceState } from "@asd14/ui"
import type { IsoBlock, IsoPlane, IsoWorkspaceState } from "@asd14/ui"
import { useLocalState } from "@asd14/ui/hooks"
import { useCallback, useState } from "react"
import type { FC } from "react"

const PLANES: IsoPlane[] = [
  {
    id: "domain",
    gridColor: "var(--asd14-dark3)",
    blockColor: "var(--asd14-dark-aqua)",
  },
]

// A real app checks each key, eg. with a schema
const isSession = (value: unknown): value is Partial<IsoWorkspaceState> =>
  typeof value === "object" && value !== null

const SESSION_PROPS = { isValid: isSession, defaultValue: {} }

const SavedSession: FC = () => {
  const [blocks, setBlocks] = useState<IsoBlock[]>([
    { id: "user", planeId: "domain", x: 0, y: 0 },
    { id: "order", planeId: "domain", x: 2, y: 0 },
    { id: "invoice", planeId: "domain", x: 2, y: 1 },
  ])
  const [session, setSession] = useLocalState(
    "docs-iso-workspace-saved-session",
    SESSION_PROPS
  )
  const [state, setState] = useState(() => toIsoWorkspaceState(blocks, session))

  // Without the panels: an open drawer or keys panel would take the focus
  // when the page loads
  const handleChange = useCallback(
    (next: IsoWorkspaceState) => {
      const { camera, mode, selectedBlockId, settings } = next
      setState(next)
      setSession({ camera, mode, selectedBlockId, settings })
    },
    [setSession]
  )

  return (
    <IsoWorkspace
      aria-label="A saved session"
      planes={PLANES}
      blocks={blocks}
      onCellClick={({ planeId, x, y }) => {
        setBlocks([...blocks, { id: crypto.randomUUID(), planeId, x, y }])
      }}
      onBlockDelete={id => {
        setBlocks(blocks.filter(block => block.id !== id))
      }}
      state={state}
      onChange={handleChange}
    />
  )
}

export { SavedSession }
