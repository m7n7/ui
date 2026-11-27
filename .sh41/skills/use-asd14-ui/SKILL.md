---
name: use-asd14-ui
description: |
  Builds UI with @asd14/ui, a terminal-inspired React UI kit on a grid of 8x16
  cells. Use when developing a React app, unless the User or the project picks
  another UI kit.
metadata:
  version: "0.1.0"
---

@asd14/ui is a React UI kit, like shadcn/ui, in the look of a terminal: one
monospace font, few colors, and every size a whole number of cells. It has no
Tailwind, no CSS-in-JS and no blur.

## Features

<!-- sh41: copied from the Usage of README.md, and from decisions 07, 08 and
09. The feature list of README.md predates the themes. Update both together -->

- `<ThemeProvider>` stores the theme, the color scheme and the fonts, and
  `useTheme` reads and sets them. The theme sets the palette, and the color
  scheme picks its dark or light tokens
- The kit's styles apply only inside `<ThemeProvider>`. The rest of the page,
  and other apps on it, keep their own styles
- Every size, gap and position is a whole number of cells, 8px wide and 16px
  tall
- One code font draws the UI and the code: JetBrains Mono by default, Fira Code
  or Gohu
- A second font, Cell Lines, draws the line, block and shape glyphs, so lines
  join across cells
- Each icon is its own SVG component in its own file, so an app bundles only the
  icons it imports

## TL;DR

- Add the kit and its peer dependency Base UI, a behavior library, to a React 19
  app:\
  `npm install @asd14/ui @base-ui/react`
- Load the styles once, in the app's global CSS:\
  `@import "@asd14/ui";`
- Preload the default fonts in the app's HTML. The text waits for its font file,
  so the preload shortens the wait. With VBlocks, the files sit at
  `/fonts/<name>.woff2`:\
  `<link rel="preload" href="/fonts/{{JetBrainsMono-Regular}}.woff2" as="font" type="font/woff2" crossorigin />`
  - The regular and the bold face of the default code font, and
    `CellLines-Regular`
- Import the components and the icons from the root:\
  `import { {{Box}}, {{GearIcon}} } from "@asd14/ui"`
- Render the root once, around the app. `defaultTheme` sets the theme until the
  user picks one: `gruvbox`, `gruvbox-material`, `flexoki` or `melange`:\
  `<ThemeProvider defaultTheme="{{gruvbox}}">{{<App />}}</ThemeProvider>`
  - `availableThemes`, `availableCodeFonts` and `availableProseFonts` limit what
    the app offers:
    `<ThemeProvider availableThemes={THEMES.filter(({ name }) => name !== "{{melange}}")}>`
- Add a theme of the app: its CSS on `[data-asd14-theme="{{mine}}"]`, in the
  kit's layer, then its entry next to the kit's:\
  `@import "{{./themes/mine.css}}" layer(asd14.tokens);`\
  `<ThemeProvider availableThemes={[...THEMES, { name: "{{mine}}", label: "{{Mine}}" }]}>`
- Read or set the theme, the scheme or a font in code, in the shape of
  `useState`:\
  `const [{ theme, isDarkMode }, { setTheme, setColorScheme }] = useTheme()`
- Let the user pick a theme, a scheme or a font: a picker over
  `availableThemes`, `availableColorSchemes`, `availableCodeFonts` or
  `availableProseFonts` from `useTheme`, eg. `Tabs`, `RadioGroup` or
  `SegmentedControl`:\
  `tabs={availableThemes.map(({ name, label }) => ({ value: name, label, content }))}`
- Draw a part in another theme or scheme, eg. a preview:\
  `<ThemeScope theme="{{flexoki}}" colorScheme="{{light}}">{{…}}</ThemeScope>`
- Color an element by a role, its fill in `--asd14-tone` and its text in
  `--asd14-on-tone`:\
  `<span data-asd14-tone="{{warning}}">`
- Read the value of each token in the theme in use, eg. to list them:\
  `const tokens = useThemeTokens()`
- Read the custom properties with a prefix on any element, from
  `@asd14/ui/hooks`:\
  `const values = useCSSVariables({{element}}, { prefix: "{{--app-}}", deps: [{{theme}}] })`
- Draw a row of segments, as a terminal's powerline prompt:\
  `<Powerline><PowerlineSegment tone="{{success}}">{{main}}</PowerlineSegment></Powerline>`
- Fill the tab row, as a Box's `bar` title:\
  `<Tabs variant="bar" aria-label="{{Example}}" tabs={{{…}}} />`
- Draw a border around a group, with its title in the top line:\
  `<Box title="{{Sign in}}" titleVariant="legend">{{…}}</Box>`
- Name a form control, with its error under it:\
  `<Field label="{{Email}}" error="{{Type an email}}"><Input name="{{email}}" /></Field>`
- Stack the Fields of a form one row apart, their labels above or beside them:\
  `<FieldGroup orientation="{{vertical|horizontal}}">{{<Field … />}}</FieldGroup>`
- Draw an icon, with its name for screen readers:\
  `<CopyIcon aria-label="{{Copy}}" />`
- Draw a box glyph, from `@asd14/ui/glyphs`:\
  `GLYPHS.lines.cornerTopLeft`
- Lay out an element with the global utilities:\
  `<div className="{{flex gap-1}}">`
- Set N rows between the children of a block:\
  `<div className="{{stack-1}}">`
- Set the space before or after one element, in rows:\
  `<Callout className="{{mt-1}}">`
- Compose them into the module class of an element with styles of its own:\
  `composes: {{flex gap-1}} from global;`
- Restyle a kit component with a utility. It wins over the component's module:\
  `<Box className="{{p-0}}">`
- Stop the kit's styles at an element, eg. where another app mounts:\
  `<div data-asd14-boundary />`

## Conventions

### Root

- Render one `ThemeProvider` around the app. It stores the theme, the color
  scheme and the code, body and heading fonts in localStorage
  - The user's choice sets the color scheme, through `useTheme`. Without a
    choice, it follows the system
  - When the app fills the page, pass a class with `min-height: 100dvh`, so the
    background covers it
- Never portal to `<body>`: the portal renders outside `ThemeProvider`, with no
  tokens. Portal into `usePortalContainer().container`, from `@asd14/ui/hooks`:
  the element `ThemeProvider` renders for popups

### Grid

- Size every box, gap and position in whole cells. A column is 8px,
  `--asd14-unit-column`. A row is 16px, `--asd14-unit-row`
- Space with the utilities. Their number counts rows on the vertical axis and
  columns on the horizontal one
  - `p-1` pads 16px above and below, and 8px left and right
  - They share Tailwind's names, not its values
- Each block brings its own space: a heading 2 rows before it and 1 after, a
  `p`, a list, a `CodeBlock` or a `Table` 1 row after, a `Callout` 2 rows around
  - Another component, eg. a `Box`, a `Button` or a `Field`, has none
  - A container's first child has no space before it, and its last child none
    after
- Space a column of content in the block flow, or with `stack-N`. Keep `gap-N`
  for a row, a 2D grid and a component's own parts
  - `gap-N` is the only space between its children: it removes theirs
- Change one element's space with `mt-N`, `mb-N`, `my-N` or `m-0`. They win over
  a stack and over the container's edge
  - In a CSS module, set `--asd14-space-before` or `--asd14-space-after` on the
    element, not its margin
- Switch a layout at a breakpoint with the `sm:`, `md:` and `lg:` utilities, eg.
  `hidden md:flex`: 640, 768 and 1024px, each a whole number of columns. Each
  applies from its width up
  - In a CSS module, use `@media (--asd14-md-up)` from a width up, or
    `@media (--asd14-md-only)` up to the next breakpoint. `xl`, 1280px, has
    `-up` only
  - The names resolve once the app's PostCSS feeds `@asd14/ui/media.css` to
    every file, eg. with `@csstools/postcss-global-data`

### Tokens

The kit has four levels of tokens. An app reads two of them:

| Level        | Contains                                               | Eg.                                                                              |
| :----------- | :----------------------------------------------------- | :------------------------------------------------------------------------------- |
| 1, system    | the grid, the type, the borders, the radii, the motion | `--asd14-unit-row`, `--asd14-font-mono`, `--asd14-radius-sm`                     |
| 2, palette   | the theme's raw colors, which an app does not read     | `--asd14-light-red`                                                              |
| 3, semantic  | the surfaces, the text, the scheme's hues, the roles   | `--asd14-bg-secondary`, `--asd14-fg-muted`, `--asd14-red`, `--asd14-color-error` |
| 4, component | a component's own tokens, which an app does not read   | `--asd14-box-line`                                                               |

```css
/* An app's CSS module */
.panel {
  composes: grid gap-1 p-1 from global;
  width: calc(40 * var(--asd14-unit-column));
  color: var(--asd14-fg-primary);
  background-color: var(--asd14-bg-secondary);
}

.error {
  color: var(--asd14-color-error);
}
```

- Read a role or a hue of level 3, never a color of the palette, level 2
  - Bad: `color: var(--asd14-light-red)`
  - Good: `color: var(--asd14-color-error)`

### Type

- `setCodeFont` from `useTheme` picks the code font
- `setBodyFont` and `setHeadingFont` pick a prose font, one of `PROSE_FONTS`.
  Without one, the body and the headings take the code font
  - A proportional prose font, eg. Inter, takes prose off the column grid. Its
    lines still align to the rows
- A border typed in glyphs, eg. `┌─┐`, meets the kit's CSS lines
  - Cell Lines lacks a few glyphs, eg. `┄`. The code font draws those, and their
    lines do not meet the kit's CSS lines

### Icons

- Import one SVG component per icon, eg. `CopyIcon`. It fills 2 columns by 1
  row, in the color of its text
  - Pass a `label` when no text sits next to the icon. Without one, screen
    readers skip it
- Draw an icon the kit lacks with `Icon`, from 16x16 paths:\
  `<Icon aria-label="Saved"><path d="M2 8h12" /></Icon>`

### Borders

- Draw a border around a group with a `Box` whose `titleVariant` is `legend`,
  `legend-center`, `legend-reverse` or `tab`. `bar`, the default, `reverse` and
  `rule` draw no border
- Leave at least one cell of padding inside a border
- Never draw a border inside a border. Mark a nested area with a background
  - A `Box` inside a `Box` with a border draws no border. Its background marks
    it

```tsx
<Box title="Sign in" titleVariant="legend">
  <Box title="Two-step code" titleVariant="reverse">
    <Field label="Code">
      <Input name="code" />
    </Field>
  </Box>
</Box>
```

### Shape

- An element with a border rounds its corners by 2px, `--asd14-radius-sm`. Its
  background and its shadow round with it, eg. a `Box` with a border, a `Table`,
  the `Combobox` list. Lines inside stay straight
- An element without a border stays square, eg. a `Button`
- Cast the kit's one shadow with `composes: shadow from global`. Never write a
  `box-shadow`
  - The shadow draws outside the element, so do not set `overflow` on it. Scroll
    a child instead
  - On an element without a border, set `--asd14-shadow-border-width: 0px`, or
    the shadow starts 1px out

### Links

- A link in prose needs no class: the kit draws it in the accent color,
  underlined
- A link with `target="_blank"` ends with the `link-external` icon, which screen
  readers read as "Opens in a new tab". Add `rel="noreferrer"`
- Render a link in the look of a button through `render`. Base UI fills the
  anchor with the children, so disable `jsx-a11y/anchor-has-content` on that
  line

```tsx
{/* eslint-disable-next-line jsx-a11y/anchor-has-content -- Base UI fills the anchor with the children */}
<Button variant="secondary" render={<a href="/settings" />}>
  Settings
</Button>
```

### Styles

- Style each component of the app with a CSS module next to it
  - An element styled only by utilities takes them in `className`
  - An element with a declaration of its own gets a module class, which composes
    the utilities it needs
- Join a module class and a `className` prop with `cn`, from `@asd14/ui`:
  `cn(css["base"], className)`
- Pass a kit component a `className` for layout only. The kit's CSS module sets
  its look
- Override the kit with the app's own CSS. The kit's rules sit in cascade
  layers, so an unlayered rule beats them at any specificity
  - An app that layers its own CSS names its layers after the kit's:
    `@layer asd14, app;`
- Take every color from a token: no hex, no gradient and no blur. Set an
  `opacity` of 0 or 1 only
- Animate only the colors, `transform` and `translate`, with
  `--asd14-transition-fast`, inside
  `@media (prefers-reduced-motion: no-preference)`

## Index

Paths are relative to the package root: the `@asd14/ui` source repo, or
`node_modules/@asd14/ui/` in an app. `docs/` exists only in the repo.

**`README.md`**, 121 lines:

- "## Installation" L:35-51
  - "### Peer dependencies" L:41-51
- "## Usage" L:53-112

**`dist/`**:

- `index.d.ts`: the root export, `components/index.d.ts` and
  `features/theme/index.d.ts`
- `components/index.d.ts`: one line per component, and the icons
- `components/icon/index.d.ts`: `Icon`, and one line per icon
- `features/theme/index.d.ts`: `ThemeProvider`, `ThemeScope`, `useTheme`,
  `useThemeTokens` and the names of the themes and the fonts
- `components/<folder>/<name>.d.ts`: the props, the defaults and an example of
  each component, eg. `components/box/box.d.ts`
- `components/icon/ui/octicons/<name>-icon.d.ts`: one file per icon, eg.
  `components/icon/ui/octicons/gear-icon.d.ts` for `GearIcon`
- `hooks/<name>.d.ts` or `hooks/<name>/<name>.d.ts`: the result and an example
  of each hook, eg. `hooks/viewport-size.d.ts` or
  `hooks/local-state/local-state.d.ts`
- `glyphs/<set>.d.ts`: the glyphs of `GLYPHS`, by set, eg. `glyphs/lines.d.ts`
- `styles/index.css`: every token and every utility class, under comments that
  say what they are for
