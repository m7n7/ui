# Add a sandbox page

A page of the docs sandbox: the tokens and the examples of one component, or one
part of the design system, eg. the Tokens page. It is not a page of an app.

## Files

```text
docs/sandbox/src/
├── index.router.tsx        # each page's <Route>
├── utils/
│   ├── pages.ts            # PAGE_METAS: each page's META, by its route id
│   └── page-meta.ts        # PageMeta, and GROUP_LABELS: the picker's groups
└── pages/<name>/
    ├── meta.ts             # META: the page's title, path and group
    ├── index.mdx           # the page: the prose in Markdown, the live parts in JSX
    ├── ui/<name>/          # (optional) a typed component of the page, eg. a demo with state
    ├── utils/              # (optional) a few functions of the page
    └── examples/<name>/    # (optional) an example that shows a data flow
```

## Literate style example

Each section writes the next lines of the Callout page.

### 1. The meta and the route

- Write the page's title, path and group in its own `meta.ts`. The page owns
  them
  - Take the group from `GROUP_LABELS`, eg. `Components :: Content`. A page
    without one fails the typecheck
- Add its `META` to `PAGE_METAS`. The picker lists the pages of a group in this
  order
- Add its `<Route>` to the router, with the path from `PAGE_METAS`. Pass
  `MDX_COMPONENTS`: it renders the page's Markdown with the kit, see MDX

```tsx
// docs/sandbox/src/pages/callout/meta.ts
const META: PageMeta = {
  title: "Callout",
  path: "/callout",
  group: "Components :: Content",
}

// docs/sandbox/src/utils/pages.ts
callout: CALLOUT_META,

// docs/sandbox/src/index.router.tsx
import CalloutPage from "@self/pages/callout/index.mdx"

<Route
  path={PAGE_METAS.callout.path}
  element={<CalloutPage components={MDX_COMPONENTS} />}
/>
```

### 2. The header

- Open a component's page with `ComponentHeader`. It renders:
  - the title, as the heading and as the browser tab's `<title>`, which React
    moves into `<head>`
  - the summary of the component's JSDoc, so the page and the code say the same
  - the component's tokens, read from its modules, and where each gets its value
- Import a file of the kit with `?raw` by its relative path. The package's
  `exports` reject a path with a query
- Open any other page with `PageHeader`, and its summary as its children

```mdx
// docs/sandbox/src/pages/callout/index.mdx
import { Callout } from "@asd14/ui"
import { Example } from "@self/features/example/index.tsx"
import { ComponentHeader } from "@self/ui/component-header/index.tsx"

import calloutCss from "../../../../../src/components/callout/callout.module.css?raw"
import calloutSource from "../../../../../src/components/callout/callout.tsx?raw"
import { META } from "./meta.ts"

<ComponentHeader
  title={META.title}
  source={calloutSource}
  modules={[calloutCss]}
/>
```

### 3. The examples

- Write each example's heading and text in Markdown, then show it in an
  `Example`: a View tab, with a Grid checkbox that draws the cells behind it,
  and a Code tab
- Name the tabs for screen readers with the heading, in `aria-label`
- Write the Code tab by hand: the component's props, in literal usage
- Write every code example so it renders when pasted into an app that set up the
  kit: only the kit's names, and a hook call inside a component, with its
  imports
- Let the View tab compute, eg. a loop over every icon, while the Code tab shows
  2 or 3 literal usages
- Write no spacing wrapper around a sample. Each block brings its own space, see
  decision 11. A column of components without their own, eg. Buttons or Fields,
  takes `stack-N`

```mdx
## Custom title

`title` replaces the default title of the variant.

<Example
  aria-label="Custom title"
  code={`
<Callout variant="tip" title="Shortcut">
  Press / to search.
</Callout>
`}>
  <Callout variant="tip" title="Shortcut">Press / to search.</Callout>
</Example>
```

## MDX

`MDX_COMPONENTS` renders Markdown with the kit. Write Markdown, and JSX only for
what Markdown cannot write, eg. a sample in an `Example`:

| Markdown                     | Renders                                    |
| :--------------------------- | :----------------------------------------- |
| `## The basics`              | `Heading`, with an `id`, eg. `the-basics`  |
| `### Gaps`                   | `Heading`                                  |
| ` ```css title="media.css" ` | `CodeBlock`, with the file name            |
| A GFM pipe table             | `Table`                                    |
| `> [!TIP]`, then the text    | `Callout`, eg. `variant="tip"`             |
| `> [!NOTE] WCAG 2.2`         | `Callout`, with the title `WCAG 2.2`       |
| `[Grid](/grid)`              | the router's `Link`, which needs no reload |
| `[Base UI](https://…)`       | an `a` that opens a new tab, with an icon  |

- Keep the text inside a JSX element on the element's line. MDX wraps text on
  its own line in a `<p>`, and a `<p>` inside a button, a span or a `PageHeader`
  breaks the HTML
- Leave no blank line inside a JSX element. MDX reads what follows it as
  Markdown
- Keep the logic out of the MDX: an `export const` in it is JavaScript, and no
  type checker reads it
  - Move a component with state, hooks or types into the page's `ui/<name>/`,
    eg. `pages/disclosure/ui/controlled-disclosure/index.tsx`
  - Move a function into the page's `utils/`
  - Keep data computed by one call, eg.
    `export const BREAKPOINTS = findCustomMedia(mediaCss)`
- Prettier skips `*.mdx`: it would wrap the text inside JSX onto its own lines.
  Indent JSX by 2 spaces, and wrap the prose at 80 columns

## Layout

- The page layout draws the header 120 columns wide, and the content 80 columns
  wide, centered under it. Fit a page in the 80 columns: a wider example scrolls
  inside its box

## Verify

- [ ] Search the page's source for a sentence you read on the page, eg. the
      description of an example. It is there, as written
- [ ] The page picker lists the page in its group
- [ ] Each heading sits 2 rows below the block above it, and each other block 1
      row, or 2 around a Callout
- [ ] The browser console shows no error, eg. a `<p>` inside a `<p>` from an MDX
      page
