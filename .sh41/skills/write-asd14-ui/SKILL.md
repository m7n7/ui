---
name: write-asd14-ui
description: |
  Writes and reviews the React kit @asd14/ui: its tokens, themes, components,
  hooks and CSS modules, and its docs. Use whenever anything inside the package
  needs changing.
metadata:
  version: "0.1.0"
---

<!-- sh41:
Sources:

- The Monospace Web, by Oskar Wickström:
  https://owickstrom.github.io/the-monospace-web/. The cell grid, its debug
  grid and the tabular header

Left out, because stylelint.config.js enforces them in the modules: no hex,
rgb, hsl, gradient or blur; no box-shadow, letter-spacing or font shorthand;
radii, font sizes, line heights and transitions from the tokens only; an
opacity of 0 or 1; no space-between; no unit in a padding, a margin or a gap
-->

A part of @asd14/ui, the kit: a token, a theme, a component, a hook, a feature
or a docs page. Each part sits on a grid of cells, each one column 8px wide and
one row 16px tall, and looks the same in every theme. Each theme has a dark and
a light color scheme. It is not a screen of an app that uses the kit.

## Input

1. The part to add or change, and the screen of the docs site or of an app that
   needs it
   - Without it, stop and ask the User

## Token levels

Four levels of tokens, top-down. Each level reads only the levels above it.

```text
1. system      src/design-system/2_tokens/system.css, fonts.css
   │           the grid, the type, the borders, the radii, the motion
   ▼
2. palette     src/design-system/2_tokens/themes/<name>.css
   │           28 colors, with the same names in every theme
   ▼
3. semantic    src/design-system/2_tokens/semantic.css
   │           the surfaces, the text, the scheme's hues, the roles (what a
   │           color is for, eg. `--asd14-color-error`), the focus, the fields
   ▼
4. component   src/components/<name>/<name>.module.css
               the component's own tokens
```

One hue down the levels, in the dark scheme of Gruvbox:

```css
/* 2. src/design-system/2_tokens/themes/gruvbox.css */
--asd14-light-red: #fb4934;

/* 3. src/design-system/2_tokens/semantic.css */
--asd14-red: var(--asd14-light-red);
--asd14-syntax-keyword: var(--asd14-red);

/* 4. src/components/box/box.module.css */
--asd14-box-line: var(--asd14-box-line-color, var(--asd14-line-primary));
```

- A component reads levels 1 and 3, never 2
  - A level-4 token that a parent sets: leave it unset, and read it with a
    fallback. Eg. CodeBlock sets `--asd14-box-bg` on the Box it renders
- A theme sets levels 2 and 3 only. A switch of color scheme changes level-3
  values only
  - A theme overrides a level-3 token only where its own design needs it: in its
    own block, or in one scheme's block when the value differs by scheme. Write
    why in the comment, with the contrast ratio when one drove the choice
- The why: `docs/decisions/06.share-one-palette-shape-across-themes.md`

## Files

- Put a design-system file in the folder of its cascade layer. The `N_` of a
  folder is the place of its layer in the statement of `index.css`, which the
  browser reads. Reorder both together
  - `asd14.components`, the fourth, has no folder there: each component's module
    sits next to its component

```text
src/
├── design-system/        # one folder per cascade layer, numbered in its order
│   ├── index.css          # the layer order, then each folder into its layer
│   ├── media/media.css    # the breakpoints, outside the layers
│   ├── 1_reset/           # asd14.reset
│   ├── 2_tokens/          # asd14.tokens
│   │   ├── system.css     # the system tokens
│   │   ├── fonts.css      # system tokens: the fonts, and the attributes that pick them
│   │   ├── themes/        # the palettes, and each theme's semantic overrides
│   │   └── semantic.css   # the semantic tokens
│   ├── 3_html-elements/   # asd14.html-elements: the plain elements, eg. h1, a, input
│   └── 6_utilities/       # asd14.utilities: index.css, then one sublayer per file
├── index.ts               # the root export: components/ and features/
├── components/
│   ├── index.ts           # exports each component
│   ├── <name>/            # one component: <name>.tsx, <name>.module.css
│   └── icon/              # Icon, and its icons in ui/<source>/, each with its license
├── features/
│   └── theme/             # ThemeProvider, ThemeScope, hooks/, ui/, docs/
├── hooks/                 # eg. useLocalState, useCSSVariables, PortalContainerProvider
└── glyphs/                # the glyph sets, eg. GLYPHS.lines
docs/site/src/
├── index.router.tsx       # each page's route
├── utils/kit-pages.ts     # finds each page of the kit, in src/**/docs/
├── utils/pages.ts         # PAGE_METAS: each page's META, by its route id
├── pages/<name>/          # a page of the site alone, eg. home
├── features/navigation/   # the sidebar of pages, and the palette that searches them
├── features/example/      # Example: a View tab and a Code tab
└── ui/component-tokens/   # ComponentTokens: the Tokens section of a page
```

## Conventions

- When a feature, the docs site or an app needs a component or a hook another
  could reuse, build it in the kit first, as a primitive without their nouns.
  Then import it, eg. `GridBox`, which the docs examples use, or
  `useDragGesture`, which the isometric feature uses
- The kit's prefix is `asd14`: `--asd14-*` tokens, `data-asd14-*` attributes and
  `ASD14<Name>` display names, eg. `ASD14Tag`
  - It keeps the kit's names apart from the app's, eg. in React DevTools
- The kind of mechanism tells the reader the kind of value:
  - Environment, a value every element below reads: a `data-asd14-<key>`
    attribute, eg. `data-asd14-theme="flexoki"`
  - Every other value: a class, eg. a utility like `tone-error` from the caller,
    or a module class like `is-active` from the component
  - A class or an attribute matches only its own element. A custom property it
    sets reaches the children, unless its `@property` sets `inherits: false`,
    eg. `--asd14-tone`
- Put each rule in its cascade layer, never `!important`. A later layer wins,
  whatever the specificity: `asd14.reset`, `asd14.tokens`,
  `asd14.html-elements`, `asd14.components`, `asd14.children`, then
  `asd14.utilities`
  - The why: `docs/decisions/10.ship-the-css-in-cascade-layers.md`
- Style a component's own elements and its children's parts, never a
  grandchild's. A child opens its root through `className`, and an inner part
  through a key of `classNames`. The parent writes its rules for them in
  `asd14.children`
  - The why: `docs/decisions/12.a-component-owns-its-look-and-its-childrens.md`
- Give a module a folder only when another file goes with it, eg. a test or its
  docs: `hooks/deep-memo/deep-memo.ts`, but `hooks/viewport-size.ts`
- Name a module's main file after its folder, eg. `button/button.tsx`, so each
  file name is unique in a tab or a search. An `index.ts` is only a barrel, eg.
  `icon/index.ts`
- Group what serves one concern into a feature, in `src/features/<name>/`: its
  state, provider, hooks, UI and docs, eg. `features/theme/`. A feature composes
  components. A component never imports a feature
- Give a component its parts as props, styled through `classNames`, when it
  draws itself from them, eg. Box's `title` frames the top line
  - Export compound parts instead when a parent needs more than a class on a
    part, or the parts are optional, eg. `SidebarHeader`
- Take a list as data when the component reads it, eg. Combobox filters and
  ranks its `items`, Tabs pairs each tab with its panel
  - Take it as `children` when the component renders them without reading or
    changing them, eg. `SidebarMenu` wraps its items in a `<ul>`
- Never read another component's token. Read a level-3 token, or take a prop,
  eg. Tabs' `isInBox`
- Size every box, gap and position in whole cells, from `--asd14-unit-column`
  and `--asd14-unit-row`
  - The why: `docs/decisions/07.align-to-an-8x16-cell-grid.md`
- Take a component's keys, focus and ARIA from Base UI, the kit's one behavior
  library
  - The why: `docs/decisions/05.use-base-ui-as-behavior-library.md`
- Blur a text field on Esc with `blurOnEscape` in its `onKeyDown`, unless the
  field handles Esc first, eg. Combobox closes its list
- Expose the change of a control as `onChange(value)`, never as Base UI's
  `onCheckedChange` or `onValueChange`

  ```tsx
  // src/components/checkbox/checkbox.tsx
  <BaseCheckbox.Root checked={isChecked} onCheckedChange={onChange}>
  ```

- Name a boolean prop by what it describes, without the component's noun: `is…`
  for the component's own state, eg. `isOpen`, `has…` for a part it draws, eg.
  Box's `hasBorder` or GridBox's `hasGrid`
- Name a module-level constant in caps, eg. `THEMES`, `LINK_LABELS` or `GLYPHS`.
  The keys inside it stay camelCase, eg. `GLYPHS.lines.cornerTopLeft`
- Take every committed state as a prop with its `onChange`, eg. `value` or
  `isOpen`. Keep only transient state, eg. a drag, as a delta over the prop
  - A native field, eg. TextInput, also takes `defaultValue`, as its HTML
    element does
  - Export the state's rules as a pure reducer when the app changes the state
    too, eg. `reduceIsoWorkspace`
  - The why: `docs/decisions/14.control-every-committed-state.md`
- Add a component with its docs page, in the shape of the Button page: one prop
  per section, each example a file in `examples/` loaded with `?raw`
- On a page, show an icon in parentheses after its name, eg.
  `` `LinkExternalIcon` (<LinkExternalIcon />) ``. A JSDoc keeps the bare name
- Leave the background of a container to its content, eg. the Tabs panel sets
  none
- An element styled only by utilities takes them in `className`. An element with
  a declaration of its own gets a module class, with every declaration it needs
- Portal a popup into `usePortalContainer().container`: the element of the
  nearest `PortalContainerProvider`, which `ThemeProvider` renders. The kit's
  styles apply only inside `ThemeProvider`

## Tutorials

Open the one for the part you add or change.

| Tutorial                                           | The part                                  |
| :------------------------------------------------- | :---------------------------------------- |
| [add-a-token.md](tutorials/add-a-token.md)         | a token of level 1, 3 or 4                |
| [add-a-theme.md](tutorials/add-a-theme.md)         | a theme: its 28 colors and its overrides  |
| [add-a-component.md](tutorials/add-a-component.md) | a component: its module, cells and tokens |
| [add-a-docs-page.md](tutorials/add-a-docs-page.md) | a page of the docs site                   |

## Recipes

Open one as well, when the problem matches.

| Recipe                                                           | Open it when                                              |
| :--------------------------------------------------------------- | :-------------------------------------------------------- |
| [add-an-icon.md](recipes/add-an-icon.md)                         | the kit lacks an icon                                     |
| [port-from-shadcn.md](recipes/port-from-shadcn.md)               | the kit lacks a component that shadcn/ui has              |
| [show-a-data-flow.md](recipes/show-a-data-flow.md)               | an example renders data in the shape an API returns       |
| [wrap-a-behavior-library.md](recipes/wrap-a-behavior-library.md) | the component needs keys, focus or ARIA, eg. a disclosure |

## Verify

- [ ] Build the kit once, then run the two watches and the docs site, each in
      its own shell. The docs site imports the kit from `dist/`, so an edit in
      `src/` shows only through the watches

  ```sh
  npm run build
  npm run watch:js   # the components and their modules
  npm run watch:css  # the design-system CSS
  npm start          # the docs site
  ```

- [ ] Open the page of the part in each theme and both schemes, with the Grid
      checkbox of its examples on. Every edge and every line sits on the cells
- [ ] `npm run lint` and `npm run typecheck` pass
