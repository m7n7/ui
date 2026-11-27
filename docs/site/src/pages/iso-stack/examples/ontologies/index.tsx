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
    <Example aria-label="Ontologies all the way down" code={toIsoStackSource}>
      <div className="stack-1 font-mono">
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
