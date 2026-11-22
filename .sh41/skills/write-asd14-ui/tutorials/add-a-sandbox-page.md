# Add a sandbox page

A page of the docs sandbox: the tokens and the examples of one component, or one
foundation, eg. the Tokens page. It is not a page of an app.

## Files

```text
docs/sandbox/src/
├── utils/routes.ts         # ROUTES: each page's id and path
├── index.router.tsx        # each path's page
├── index.pages.ts          # PAGE_METAS: each page's META, by its id
├── features/page-picker/
│   └── utils/groups.ts     # PAGE_GROUP: the picker group of each page
└── pages/<name>/
    ├── meta.ts             # META: the page's title
    ├── index.tsx           # the page, flat and literal
    ├── ui/                 # (optional) the named components of the page
    ├── utils/              # (optional) a few functions of the page
    └── examples/<name>/    # (optional) an example that shows a data flow
```

## Literate style example

Each section writes the next lines of the Callout page.

### 1. The route

- Add the page's id and path to `ROUTES`, and its `<Route>` to the router
- Write its title in its own `meta.ts`, and add its `META` to `PAGE_METAS`. The
  root passes them to the page picker
- Give its id a group of the picker, in `PAGE_GROUP`: Overview, Foundations,
  Containers, Forms or Content. A page in no group fails the typecheck

```tsx
// docs/sandbox/src/utils/routes.ts
callout: "/callout",

// docs/sandbox/src/index.router.tsx
<Route path={ROUTES.callout} element={<CalloutPage />} />

// docs/sandbox/src/pages/callout/meta.ts
const META: PageMeta = {
  title: "Callout",
}

// docs/sandbox/src/index.pages.ts
callout: CALLOUT_META,

// docs/sandbox/src/features/page-picker/utils/groups.ts
callout: "Content",
```

### 2. The header

- Take the summary from the component's JSDoc, so the page and the code say the
  same
- Open the page with `PageHeader`: it renders the title as the heading and as
  the browser tab's `<title>`, which React moves into `<head>`

```tsx
// docs/sandbox/src/pages/callout/index.tsx
import { Callout } from "@asd14/ui"
import { Example } from "@self/features/example/index.tsx"
import { ComponentTokens } from "@self/ui/component-tokens/index.tsx"
import { InlineCode } from "@self/ui/inline-code/index.tsx"
import { PageHeader } from "@self/ui/page-header/index.tsx"
import { findCommentSummary } from "@self/utils/source.ts"
import type { FC } from "react"

import { META } from "./meta.ts"
import calloutCss from "../../../../../src/ui/callout/callout.module.css?raw"
import calloutSource from "../../../../../src/ui/callout/callout.tsx?raw"

const CALLOUT_SUMMARY = findCommentSummary(calloutSource, "Callout")

const CalloutPage: FC = () => (
  <>
    <PageHeader title={META.title}>
      <InlineCode text={CALLOUT_SUMMARY} />
    </PageHeader>
```

### 3. The tokens

- List the component's tokens before its examples. `ComponentTokens` reads them
  from the module and shows where each gets its value

```tsx
    <ComponentTokens modules={[calloutCss]} />
```

### 4. The examples

- Show each example in an `Example`: a View tab, with a Grid checkbox that draws
  the cells behind it, and a Code tab
- Write the Code tab by hand: the component's props, in literal usage
- Let the View tab compute, eg. a loop over every icon, while the Code tab shows
  2 or 3 literal usages
- Write the page flat and literal, so a reader finds each string of the page in
  its source
  - Split a page only into named components, in its own `ui/`. Keep its `utils/`
    small

```tsx
    <Example
      title="Custom title"
      description="`title` replaces the default title of the variant."
      code={`
<Callout variant="tip" title="Shortcut">
  Press / to search.
</Callout>
`}>
      <Callout variant="tip" title="Shortcut">
        Press / to search.
      </Callout>
    </Example>
  </>
)

export { CalloutPage }
```

### 5. A data flow

- Give an example that shows a data flow its own folder, `examples/<name>/`,
  with `data.ts`, the shape an API returns, and `utils/`, the transform
- Its Code tab may show the transform file, through a `?raw` import

```text
docs/sandbox/src/pages/iso-stack/examples/ontologies/
├── index.tsx               # OntologiesExample
├── data.ts                 # ONTOLOGIES, as the builder's API returns them
└── utils/to-iso-stack.tsx  # toIsoStack: the ontologies to the props of IsoStack
```

```tsx
// docs/sandbox/src/pages/iso-stack/examples/ontologies/index.tsx
import { ONTOLOGIES, ONTOLOGY_EDGES } from "./data.ts"
import { toIsoStack } from "./utils/to-iso-stack.tsx"
import toIsoStackSource from "./utils/to-iso-stack.tsx?raw"

const STACK = toIsoStack(ONTOLOGIES, ONTOLOGY_EDGES)

const OntologiesExample: FC = () => (
  <Example title="Ontologies all the way down" code={toIsoStackSource}>
    <IsoStack aria-label="Ontologies all the way down" {...STACK} />
  </Example>
)
```

## Layout

- The page layout draws the header 120 columns wide, and the content 80 columns
  wide, centered under it. Fit a page in the 80 columns: a wider example scrolls
  inside its box

## Foundation pages

- The Tokens page shows levels 1 to 3, each in a kit `Table`
  - Define the tokens of a section before a table uses them, eg. the surfaces
    and the text before the contrast matrix
  - Write a sentence above each table that says what it shows
  - Put the thresholds in a `Callout`
- The Icons page lists every glyph and where it comes from: a font, or an SVG
  component

## Verify

- [ ] Search the page's source for a sentence you read on the page, eg. the
      description of an example. It is there, as written
- [ ] The page picker lists the page in its group
