# Add a token

A token names one value the kit reuses: a size, the role of a color, or a value
one component reads. It is not a palette color: a theme sets those.

## Literate style example

### 1. The level

| The token contains                                                            | Level | File                           |
| :---------------------------------------------------------------------------- | :---- | :----------------------------- |
| a size, a font, a border width, a radius or a motion, the same in every theme | 1     | `system.css` or `fonts.css`    |
| what a color is for, eg. the background on hover                              | 3     | `semantic.css`                 |
| a value one component reads, eg. its background                               | 4     | the component's `*.module.css` |

### 2. The token

- Write a comment above the token that says what it is for. The Tokens page of
  the sandbox shows it

#### 2.1. Level 1: a size or a font

- Derive a size from `--asd14-unit-column` or `--asd14-unit-row`, so it stays
  whole cells
- Add a font as WOFF2, with its license, in `src/design-system/2_tokens/fonts/`.
  Point its `@font-face` in `fonts.css` at the WOFF2 file only
  - List it in `CODE_FONTS` or `PROSE_FONTS`, in
    `src/components/theme/utils/fonts.ts`, or the theme rejects it
  - Give it an attribute block in `fonts.css`, eg.
    `[data-asd14-code-font="fira-code"]`

```css
/* src/design-system/2_tokens/system.css */
[data-asd14-color-scheme] {
  /* The width of a page's content, near 80 characters a line */
  --asd14-content-width: calc(80 * var(--asd14-unit-column));
}
```

#### 2.2. Level 3: one value per scheme

- Map a surface, a text color or a hue twice, from the palette: in the dark
  block and in the light block
- Write a role once, in the block both schemes share, from other level-3 tokens
- Pair a background with the color of the text on it, eg. `--asd14-color-hover`
  and `--asd14-color-on-hover`

```css
/* src/design-system/2_tokens/semantic.css */
[data-asd14-color-scheme="dark"] {
  --asd14-bg-tertiary: var(--asd14-dark2);
}

[data-asd14-color-scheme="light"] {
  --asd14-bg-tertiary: var(--asd14-light2);
}

[data-asd14-color-scheme] {
  /* The background of a clickable element on hover, and the text on it */
  --asd14-color-hover: var(--asd14-bg-tertiary);
  --asd14-color-on-hover: var(--asd14-fg-primary);
}
```

```css
/* src/design-system/2_tokens/themes/mutant.css */
[data-asd14-theme="mutant"] {
  /* The focus background alone shows the focus, and a hover takes the same background */
  --asd14-field-focus-ring: none;
  --asd14-color-hover: var(--asd14-field-focus-bg);
}
```

#### 2.3. Level 4: a component's own token

- The component owns its token, and reads it with a fallback to a role
- A level-4 token a variant sets: set it in the variant, read it in `base`

```css
/* src/components/box/box.module.css */
.base {
  /* CodeBlock sets `--asd14-box-bg` for a background of its own */
  --asd14-box-fill: var(--asd14-box-bg, var(--asd14-bg-secondary));
}
```

```css
/* src/components/code-block/code-block.module.css */
.base {
  --asd14-box-bg: var(--asd14-bg-overlay);
}
```

- Name a token that several components read by its role, never after the first
  component that read it, eg. `--asd14-inset-bg`, the background of inline code
  and of the top of an IsoStack slab

### 3. The Tokens page

- The Tokens page reads level-1 and level-3 tokens by prefix, eg.
  `--asd14-unit-`, or by name, eg. `ROLES`. Add the token to a section when none
  reads it
- `ComponentTokens` lists a level-4 token on the page of its component, from the
  module

```tsx
// docs/sandbox/src/pages/tokens/index.tsx
const ROLES = [
  "accent",
  "success",
  "warning",
  "error",
  "info",
  "important",
  "hover",
] as const
```

## Verify

- [ ] The Tokens page, `/tokens`, lists a new level-1 or level-3 token
- [ ] The page of the component lists a new level-4 token in its Tokens section
