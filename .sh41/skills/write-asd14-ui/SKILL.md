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

A part of @asd14/ui, the kit: a token, a theme, a component or a sandbox page.
Each part sits on a grid of cells, each one column 8px wide and one row 16px
tall, and looks the same in every theme. It is not a screen of an app that uses
the kit.

Each theme has a dark and a light color scheme.

Cell Lines is the font that draws the line, block and shape glyphs, on the
pixels of the CSS lines. The code font or the prose font draws every other
glyph. `CODE_FONTS` and `PROSE_FONTS` in `src/features/theme/utils/fonts.ts`
list them.

## Token levels

Four levels of tokens, top-down. Each level reads only the levels above it.

```text
1. system      src/design-system/system.css, fonts.css
   │           the grid, the type, the borders, the radii, the motion
   ▼
2. palette     src/design-system/themes/<name>.css
   │           28 colors, with the same names in every theme
   ▼
3. semantic    src/design-system/semantic.css
   │           the surfaces, the text, the scheme's hues, the roles (what a
   │           color is for, eg. `--asd14-color-error`), the focus, the fields
   ▼
4. component   src/ui/<name>/<name>.module.css
               the component's own tokens
```

One hue down the levels, in the dark scheme of Gruvbox:

```css
/* 2. src/design-system/themes/gruvbox.css */
--asd14-light-red: #fb4934;

/* 3. src/design-system/semantic.css */
--asd14-red: var(--asd14-light-red);
--asd14-color-error: var(--asd14-red);

/* 4. src/ui/code-block/code-block.module.css */
color: var(--asd14-code-keyword, var(--asd14-red));
```

- A component reads levels 1 and 3, never 2
  - A level-4 token that a parent sets: leave it unset, and read it with a
    fallback. Eg. CodeBlock sets `--asd14-box-bg` on the Box it renders
- A theme sets levels 2 and 3 only. A switch of color scheme changes level-3
  values only
  - A theme overrides a level-3 token only where its own design needs it: in its
    own block, or in one scheme's block when the value differs by scheme. Write
    why in the comment, with the contrast ratio when one drove the choice
  - Known exception: Flexoki, Melange and Mutant set the level-4
    `--asd14-code-*` tokens, until level 3 contains syntax colors
- The why: `docs/decisions/06.share-one-palette-shape-across-themes.md`

## Input

1. The part to add or change, and the screen of the sandbox or of an app that
   needs it
   - Without it, stop and ask the User

## Files

```text
src/
├── design-system/
│   ├── index.css          # imports the files below
│   ├── system.css         # level 1
│   ├── fonts.css          # level 1: the fonts, and the attributes that pick them
│   ├── themes/<name>.css  # level 2, and the theme's level-3 overrides
│   ├── semantic.css       # level 3
│   ├── elements.css       # the plain elements, eg. h1, hr, a, code
│   ├── forms.css          # the plain form elements
│   └── utilities.css      # the global classes, eg. flex, gap-1, shadow
├── index.ts               # the root export: ui/ and features/
├── ui/
│   ├── index.ts           # exports each component
│   ├── <name>/            # one component: <name>.tsx, <name>.module.css
│   ├── icon/              # one Octicon per file, next to OCTICONS-LICENSE.txt
├── features/
│   └── theme/             # ThemeProvider, useTheme, ColorSchemeSwitch
├── hooks/                 # eg. useLocalState, PortalContainerProvider
└── icons/                 # the glyph sets, eg. icons.lines
docs/sandbox/src/
├── index.router.tsx       # each page's route
├── index.pages.ts         # each page's META, for the page picker
├── utils/routes.ts        # each page's id and path
├── pages/<name>/          # one page per component or foundation, and its meta.ts
├── features/page-picker/  # PagePicker and its groups of pages
├── features/example/      # Example: a View tab and a Code tab
└── ui/component-tokens/   # ComponentTokens: the Tokens section of a page
```

## Conventions

- When the sandbox or an app needs a component another could reuse, build it in
  the kit first, as a primitive without their nouns. Then import it, eg.
  `GridBlock`, which the sandbox examples use
- The kit's prefix is `asd14`: `--asd14-*` tokens, `data-asd14-*` attributes and
  `ASD14<Name>` display names, eg. `ASD14Tag`
  - It keeps the kit's names apart from the app's, eg. in React DevTools
- Size every box, gap and position in whole cells, from `--asd14-unit-column`
  and `--asd14-unit-row`
  - The why: `docs/decisions/07.align-to-an-8x16-cell-grid.md`
- Take a component's keys, focus and ARIA from Base UI, the kit's one behavior
  library
  - The why: `docs/decisions/05.use-base-ui-as-behavior-library.md`
- Expose the change of a control as `onChange(value)`, never as Base UI's
  `onCheckedChange` or `onValueChange`

  ```tsx
  // src/ui/checkbox/checkbox.tsx
  <BaseCheckbox.Root checked={isChecked} onCheckedChange={onChange}>
  ```

- Leave the background of a container to its content, eg. the Tabs panel sets
  none
- An element styled only by utilities takes them in `className`. An element with
  a declaration of its own gets a module class, which composes the utilities it
  needs
- Put a unit that holds state the app shares in `features/`, eg. the theme. A
  component in `ui/` never imports from `features/`
- Portal a popup into `usePortalContainer().container`: the element of the
  nearest `PortalContainerProvider`, which `ThemeProvider` renders. The kit's
  styles apply only inside `ThemeProvider`

## Tutorials

Open the one for the part you add or change.

| Tutorial                                                 | The part                                  |
| :------------------------------------------------------- | :---------------------------------------- |
| [add-a-token.md](tutorials/add-a-token.md)               | a token of level 1, 3 or 4                |
| [add-a-theme.md](tutorials/add-a-theme.md)               | a theme: its 28 colors and its overrides  |
| [add-a-component.md](tutorials/add-a-component.md)       | a component: its module, cells and tokens |
| [add-a-sandbox-page.md](tutorials/add-a-sandbox-page.md) | a page of the docs sandbox                |

## Recipes

Open one as well, when the problem matches.

| Recipe                                                           | Open it when                                              |
| :--------------------------------------------------------------- | :-------------------------------------------------------- |
| [add-an-icon.md](recipes/add-an-icon.md)                         | the kit lacks an icon                                     |
| [port-from-shadcn.md](recipes/port-from-shadcn.md)               | the kit lacks a component that shadcn/ui has              |
| [wrap-a-behavior-library.md](recipes/wrap-a-behavior-library.md) | the component needs keys, focus or ARIA, eg. a disclosure |

## Verify

- [ ] Build the kit once, then run the two watches and the sandbox, each in its
      own shell. The sandbox imports the kit from `dist/`, so an edit in `src/`
      shows only through the watches

  ```sh
  npm run build
  npm run watch:js   # the components and their modules
  npm run watch:css  # the design-system CSS
  npm start          # the sandbox
  ```

- [ ] Open the page of the part in each theme and both schemes, with the Grid
      checkbox of its examples on. Every edge and every line sits on the cells
- [ ] `npm run lint` and `npm run typecheck` pass
