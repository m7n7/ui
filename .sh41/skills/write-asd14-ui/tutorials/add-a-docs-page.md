# Add a docs page

A page of the docs site: one component, hook or feature of the kit, or one part
of the design system, eg. the Tokens page. It is not a page of an app.

## Files

```text
src/<part>/<name>/docs/      # the page, next to the code it documents
├── meta.ts                  # META: the page's title, path, group, type and source
├── index.mdx                # the page: the prose in Markdown, the live parts in JSX
└── examples/<name>.tsx      # one example per file
docs/site/src/
├── index.router.tsx         # KIT_PAGE_COMPONENTS: what a page renders without an import
├── utils/
│   ├── kit-pages.ts         # finds each src/**/docs/meta.ts and its index.mdx
│   └── page-meta.ts         # PageMeta, GROUP_LABELS and PAGE_TYPES
└── pages/<name>/            # a page of the site alone, eg. home
```

## Literate style example

Each section writes the next lines of the useDragGesture page.

### 1. The meta

- Write the page's title, path, group, type and source in its own `meta.ts`.
  `kit-pages.ts` finds it by its place, so a new page needs no line in the
  router
  - Take the group from `GROUP_LABELS`, eg. `Hooks`. A page without one throws
    when the site loads
  - Take the type from `PAGE_TYPES`: `component`, `hook` or `feature`. The
    sidebar shows it as an icon before the title. Leave it out on a guide, eg.
    Grid
  - Set `source`, the text of the entity's file, from a `?raw` import. The
    summary of its JSDoc describes the page in the palette
  - A page with no single source file, eg. Tokens, sets `description` instead:
    the text of its `PageHeader`

```ts
// src/hooks/drag-gesture/docs/meta.ts
import source from "../drag-gesture.ts?raw"

const META = {
  title: "useDragGesture",
  path: "/use-drag-gesture",
  group: "Hooks",
  type: "hook",
  source,
}
```

### 2. The header

- Render the entity's JSDoc, in this order. Each part renders nothing when the
  JSDoc has no such part
  - `PageHeader`, with `JSDocSummary`: the title, and the summary
  - `JSDocDescription`: the paragraphs and lists under the summary
  - `JSDocExample`: each `@example`
  - `JSDocThrows`: each `@throws`
  - `JSDocSeeAlso`: each `@see`, with why the reader picks it
- Write a fact of the entity in its JSDoc, never in the page. When the page
  needs a fact the JSDoc lacks, add it to the JSDoc

```mdx
<PageHeader title={META.title}>
  <JSDocSummary source={META.source} name={META.title} />
</PageHeader>

<JSDocDescription source={META.source} name={META.title} />

<JSDocExample source={META.source} name={META.title} />

<JSDocSeeAlso source={META.source} name={META.title} />
```

### 3. The contract

- List what the entity takes and gives with `TSTypeList`: one line per member,
  `name?: type = default`, then the prose of its JSDoc
  - A hook: `## Input`, its `Use<Name>Props`, then `## Output`, its
    `Use<Name>Result`
  - A hook with more than one parameter, eg. useIsoCamera: `## Input`, its
    `Use<Name>Fn`, which lists the parameters
  - A component: `## Props`, its `<Name>Props`
  - A page of several components, eg. Checkbox and CheckboxGroup: `## Props`,
    one tab per type, with `TSTypeTabs`, the page's component first. Each tab
    shows its type's JSDoc summary above the list
    - Name a type another file declares as `{ name, source }`, with the file's
      text from a `?raw` import, eg.
      `{ name: "FieldGroupProps", source: fieldGroupSource }`
  - Leave out a type that adds none of the kit's own props, eg. one of
    `children` and `className` only
- Name each type the page lists in the source, with its JSDoc, eg.
  `type UseDragGestureResult = readonly [isDragging: boolean, ref: RefCallback<HTMLElement>]`
- `TSTypeList` reads, without a prop:
  - each side of an `&`
  - a union of objects on a side of an `&`, eg. Button's `variant` and `size`.
    It lists each branch's members under `// one of`, then `// or`, as the type
    pairs them
  - a type the file imports from another file of the kit
  - `Omit`, `Pick` and `Partial` of a type the kit declares, eg.
    `Omit<TextInputProps, "type">`. It never lists a native prop, eg. one of
    `ComponentProps<"input">`, so a page never links one
  - the type a member is, eg. `size: ElementSize`, a list of it, eg.
    `readonly IsoCell[]` or `TabsItem<TValue>[]`, or a parameter's, eg.
    `delta: DragDelta`. It lists that type's members under the member. A type
    nests at its first use, and each later use links to it
  - a union of literals or a function a member's line names, eg. `SpinnerSize`.
    Its name opens a popover with the type and its JSDoc
- Set `depth` to nest more than one level, eg. `depth={2}` on useIsoCamera's
  `camera: IsoCameraView`, then its `camera: IsoCamera`
- Show a type that has no members, eg. a function or a union of strings, as
  written, with `TSType`

```mdx
## Input

<TSTypeList source={META.source} name="UseDragGestureProps" />

## Output

<TSTypeList source={META.source} name="UseDragGestureResult" />
```

### 4. The examples

- Open a feature's page with a Demo, every capability wired in, as its pitch.
  Then teach: the smallest example that renders, then one part per section
  - Bad: the first lesson of IsoWorkspace shows its toolbar and powerline
  - Good: a Demo, then a bare scene, blocks and modes, the camera, the
    workspace, its keyboard layers, its state, the plane colors, the actions,
    the labels
- Write each example in its own file in `examples/`, and import it twice: the
  component for the View tab, and its text with `?raw` for the Code tab
- Write every example so it renders when pasted into an app that set up the kit:
  only the kit's names, imported from `@asd14/ui` or `@asd14/ui/hooks`
- In each section, link the members it teaches with `TSTypeLinks`, not every
  member its example sets. Put the line above its `Example`, or under its
  heading when it shows only a code block. Its line, eg.
  `UseDragGestureProps: onStart, onEnd`, jumps to each member's line in the
  list, and selects its tab
  - Never link `children` or `className`
  - Skip the line when the section teaches no member
  - Wrap the lines of several types in `TSTypeLinkList`, which lists them under
    one "Props:". Leave no blank line between them
- Write prose under a heading only to describe the example. The list above
  already states each member's facts
- Name the tabs for screen readers with the heading, in `aria-label`
- Write no spacing wrapper around an example. Each block brings its own space,
  see decision 11. A column of components without their own, eg. Buttons or
  Fields, takes `stack-N`

```mdx
import { StartAndEnd } from "./examples/start-and-end.tsx"
import startAndEndCode from "./examples/start-and-end.tsx?raw"

## Start and end

<TSTypeLinks source={META.source} name="UseDragGestureProps" members={["onStart", "onEnd"]} />

<Example aria-label="Start and end" code={startAndEndCode}>
  <StartAndEnd />
</Example>
```

### 5. The tokens

- End a component's page with `ComponentTokens`: the component's tokens, read
  from its modules, and where each gets its value

```mdx
import buttonCss from "../button.module.css?raw"

<ComponentTokens modules={[buttonCss]} />
```

## MDX

A page renders `KIT_PAGE_COMPONENTS` without importing them, eg. `Example`,
`TSTypeList` and the `JSDoc*` parts: a page of the kit never imports the docs
site. Write Markdown, and JSX only for what Markdown cannot write:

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
  - Move a component with state, hooks or types into `examples/`
  - Keep data computed by one call, eg.
    `export const BREAKPOINTS = findCustomMedia(mediaCss)`
- Prettier skips `*.mdx`: it would wrap the text inside JSX onto its own lines.
  Indent JSX by 2 spaces, and wrap the prose at 80 columns

## Layout

- The page layout draws the header 110 columns wide, and the content 82 columns
  wide, centered under it. Fit a page in the 82 columns: a wider example scrolls
  inside its box

## Verify

- [ ] Search the page's source for a sentence you read on the page, eg. the
      description of an example. It is there, as written
- [ ] The sidebar lists the page in its group, with the icon of its type
- [ ] Each link of a "Props:" line highlights its member's line
- [ ] Each heading sits 2 rows below the block above it, and each other block 1
      row, or 2 around a Callout
- [ ] The browser console shows no error, eg. a `<p>` inside a `<p>` from an MDX
      page
