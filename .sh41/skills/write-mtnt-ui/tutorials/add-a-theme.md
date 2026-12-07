# Add a theme

A theme of the kit: 28 palette colors, and the level-3 tokens its own design
changes. It is not a color scheme: each theme has a dark and a light one.

The why: `docs/decisions/02.hold-theme-in-root.md` and
`docs/decisions/06.share-one-palette-shape-across-themes.md`

## Files

```text
src/design-system/2_tokens/themes/<name>.css     # the theme
src/design-system/index.css                      # imports it
src/features/theme/utils/themes.ts               # THEMES lists it, with its label
src/features/theme/docs/ui/theme-tabs/index.tsx  # THEME_SOURCES shows its file
```

## Literate style example

Each section writes the next lines of `gruvbox.css`.

### 1. The source

- Name the palette, its author and its link in the header

```css
/* src/design-system/2_tokens/themes/gruvbox.css */
/**
 * Gruvbox, by Pavel Pertsev: https://github.com/morhetz/gruvbox
 *
 * The palette of colors/gruvbox.vim, `s:gb`. semantic.css maps it to roles
 */
```

### 2. The neutrals

- Set all 14. Keep each step brighter than the one before, from `dark0-hard` to
  `dark4` and from `light4` to `light0-hard`
- Repeat a color where the source has no step between two, and say so in the
  comment
- Use one color for two steps 1.1:1 apart or less, rather than break the order

```css
[data-mtnt-theme="gruvbox"] {
  /* Darks, darkest first */
  --mtnt-dark0-hard: #1d2021;
  --mtnt-dark0: #282828;
  --mtnt-dark0-soft: #32302f;
  --mtnt-dark1: #3c3836;
  --mtnt-dark2: #504945;
  --mtnt-dark3: #665c54;
  --mtnt-dark4: #7c6f64;

  /* Lights, lightest first */
  --mtnt-light0-hard: #f9f5d7;
  --mtnt-light0: #fbf1c7;
  --mtnt-light0-soft: #f2e5bc;
  --mtnt-light1: #ebdbb2;
  --mtnt-light2: #d5c4a1;
  --mtnt-light3: #bdae93;
  --mtnt-light4: #a89984;
```

### 3. The hues

- Set each of the 7 hues twice, light and dark: red, green, yellow, blue,
  purple, aqua and orange
  - The dark scheme draws with the light hues, the light scheme with the dark
    ones
- Name a color by what it is, eg. `--mtnt-dark-red`. Level 3 says what it is
  for, eg. `--mtnt-color-error`

```css
  /* Light hues, gruvbox.vim's bright_* */
  --mtnt-light-red: #fb4934;
  --mtnt-light-green: #b8bb26;
  --mtnt-light-yellow: #fabd2f;
  --mtnt-light-blue: #83a598;
  --mtnt-light-purple: #d3869b;
  --mtnt-light-aqua: #8ec07c;
  --mtnt-light-orange: #fe8019;

  /* Dark hues, gruvbox.vim's faded_*. Dark green, yellow and aqua stay under
     the 4.5:1 of text on light0. light0 on dark yellow is 3.3:1 (dark0
     3.9:1), accepted for bold Tag text */
  --mtnt-dark-red: #9d0006;
  --mtnt-dark-green: #79740e;
  --mtnt-dark-yellow: #b57614;
  --mtnt-dark-blue: #076678;
  --mtnt-dark-purple: #8f3f71;
  --mtnt-dark-aqua: #427b58;
  --mtnt-dark-orange: #af3a03;
}
```

### 4. The overrides

```css
[data-mtnt-theme="gruvbox"][data-mtnt-color-scheme="dark"] {
  /* dark0-hard is 4.77:1 on light red, dark0 4.3:1 */
  --mtnt-color-on-error: var(--mtnt-bg-overlay);
}
```

### 5. The name

- Import the file into the `mtnt.tokens` layer, then list it in `THEMES`, with
  its label
- Add its file to the docs site's `THEME_SOURCES`: the typecheck fails until you
  do

```css
/* src/design-system/index.css */
@import "./2_tokens/themes/gruvbox.css" layer(mtnt.tokens);
```

```ts
// src/features/theme/utils/themes.ts
const THEMES = [
  { name: "gruvbox", label: "Gruvbox" },
  { name: "gruvbox-material", label: "Gruvbox Material" },
  { name: "flexoki", label: "Flexoki" },
  { name: "melange", label: "Melange" },
] as const satisfies readonly AvailableTheme[]
```

```tsx
// src/features/theme/docs/ui/theme-tabs/index.tsx
import gruvboxCss from "../../../../../design-system/2_tokens/themes/gruvbox.css?raw"

const THEME_SOURCES: Record<KitThemeName, string> = {
  "gruvbox": gruvboxCss,
  …
}
```

## Verify

- [ ] Open `/tokens` in the theme, in both schemes. A "low" tag marks each text
      color under 4.5:1 on a surface. Fix the pair, or write why the theme
      accepts it, as `gruvbox.css` does for dark yellow
