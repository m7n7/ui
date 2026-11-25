# Show a data flow

An example of a sandbox page that renders data as an app gets it: the shape an
API returns, and the transform to the props of the component. It is not an
example with literal props.

## Steps

1. Create the folder of the example, `examples/<name>/`, in the folder of the
   page
2. Write `data.ts`: the data, in the shape the API returns
3. Write the transform in `utils/`: the data to the props of the component
4. Render the component in an `Example`, with the props the transform returns
   - Its Code tab may show the transform file, through a `?raw` import
5. Render the example in the page's MDX, under its heading and its text, eg.
   `<OntologiesExample />`

## Example: OntologiesExample

```text
docs/sandbox/src/pages/iso-stack/examples/ontologies/
├── index.tsx               # OntologiesExample
├── data.ts                 # ONTOLOGIES, as the builder's API returns them
└── utils/to-iso-stack.tsx  # toIsoStack: the ontologies to the props of IsoStack
```

```tsx
// docs/sandbox/src/pages/iso-stack/examples/ontologies/index.tsx
import { IsoStack } from "@asd14/ui"
import { Example } from "@self/features/example/index.tsx"
import type { FC } from "react"

import { ONTOLOGIES, ONTOLOGY_EDGES } from "./data.ts"
import { toIsoStack } from "./utils/to-iso-stack.tsx"
import toIsoStackSource from "./utils/to-iso-stack.tsx?raw"

const STACK = toIsoStack(ONTOLOGIES, ONTOLOGY_EDGES)

const OntologiesExample: FC = () => (
  <Example aria-label="Ontologies all the way down" code={toIsoStackSource}>
    <IsoStack aria-label="Ontologies all the way down" {...STACK} />
  </Example>
)

export { OntologiesExample }
```
