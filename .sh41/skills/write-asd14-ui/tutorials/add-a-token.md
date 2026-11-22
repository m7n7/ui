# Add a token

A token names one value the kit reuses: a size, the role of a color, or a value
one component reads. It is not a palette color: a theme sets those.

## Pick the level

| The token contains                                                            | Level | File                           |
| :---------------------------------------------------------------------------- | :---- | :----------------------------- |
| a size, a font, a border width, a radius or a motion, the same in every theme | 1     | `system.css` or `fonts.css`    |
| what a color is for, eg. the background on hover                              | 3     | `semantic.css`                 |
| a value one component reads, eg. its background                               | 4     | the component's `*.module.css` |

## Literate style example

Each section adds one token at its level.

### 1. Level 1: a size or a font

- Derive a size from `--asd14-unit-column` or `--asd14-unit-row`, so it stays
  whole cells
- Write a comment above each token that says what it is for. The Tokens page of
  the sandbox shows it
- Add a font as WOFF2, with its license, in `src/design-system/fonts/`. Point
  its `@font-face` in `fonts.css` at the WOFF2 file only

```css
/* src/design-system/system.css */
[data-asd14-color-scheme] {
  /* The width of a page's content, near 80 characters a line */
  --asd14-content-width: calc(80 * var(--asd14-unit-column));
}
```

### 2. Level 3: one value per scheme

- Map a surface, a text color or a hue twice, from the palette: in the dark
  block and in the light block
- Write a role once, in the block both schemes share, from other level-3 tokens
- Pair a background with the color of the text on it, eg. `--asd14-color-hover`
  and `--asd14-color-on-hover`

```css
/* src/design-system/semantic.css */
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

### 3. A theme's override

```css
/* src/design-system/themes/mutant.css */
[data-asd14-theme="mutant"] {
  /* The focus background alone shows the focus, and a hover takes the same background */
  --asd14-field-focus-ring: none;
  --asd14-color-hover: var(--asd14-field-focus-bg);
}
```

### 4. Level 4: a component's own token

- The component owns its token, and reads it with a fallback to a role
- A level-4 token a variant sets: set it in the variant, read it in `base`

```css
/* src/ui/box/box.module.css */
.base {
  /* CodeBlock sets `--asd14-box-bg` for a background of its own */
  --asd14-box-fill: var(--asd14-box-bg, var(--asd14-bg-secondary));
}
```

```css
/* src/ui/code-block/code-block.module.css */
.base {
  --asd14-box-bg: var(--asd14-bg-overlay);
}
```

- Name a token that several components read by its role, never after the first
  component that read it, eg. `--asd14-inset-bg`, the background of inline code
  and of the top of an IsoStack slab

## Verify

- [ ] The Tokens page, `/tokens`, lists a new level-1 or level-3 token only when
      one of its sections reads it, by prefix, eg. `--asd14-unit-`, or by name,
      eg. `ROLES`. Add the token to a section when none does
- [ ] The page of the component lists a new level-4 token in its Tokens section
