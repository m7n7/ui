import { IsoStack } from "@asd14/ui"
import type { IsoSelectTarget } from "@asd14/ui"
import { Example } from "@self/features/example/index.tsx"
import { useState } from "react"
import type { FC } from "react"

import { ONTOLOGIES, ONTOLOGY_EDGES } from "./data.ts"
import { toIsoStack } from "./utils/to-iso-stack.tsx"
import toIsoStackSource from "./utils/to-iso-stack.tsx?raw"

const STACK = toIsoStack(ONTOLOGIES, ONTOLOGY_EDGES)

const formatTarget = (target?: IsoSelectTarget) =>
  target === undefined
    ? "none"
    : target.cellId === undefined
      ? target.paneId
      : `${target.paneId}/${target.cellId}`

const OntologiesExample: FC = () => {
  const [selected, setSelected] = useState<IsoSelectTarget>()

  return (
    <Example
      title="Ontologies all the way down"
      description="The Code tab shows `toIsoStack`, which turns ontologies, each a graph with positions in px, into the props of IsoStack. Hover a cell to draw its chain in the accent color."
      code={toIsoStackSource}>
      <div className="grid gap-1 font-mono">
        <IsoStack
          aria-label="Ontologies all the way down"
          {...STACK}
          onSelect={setSelected}
        />
        <span>Selected: {formatTarget(selected)}</span>
      </div>
    </Example>
  )
}

export { OntologiesExample }
