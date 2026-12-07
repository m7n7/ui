# Add a component

A component of the kit: its CSS module, its cells, its tokens and its name. It
is not a component of an app.

## Files

```text
src/components/
├── index.ts               # exports each component
└── button/
    ├── button.tsx
    └── button.module.css
```

## Literate style example

Each section writes the next lines of `Button`.

### 1. The module

- Create `<name>.module.css` next to `<name>.tsx`. Import it as `css`, and read
  a class as `css["base"]`
- Name the classes `base`, `variant-<name>` and `size-<sm|md|lg>`, default `md`,
  and each element by its role, eg. `header`
- `cn` joins the caller's `className` last, after the module's classes
- Open the module with the kit's layer statement, then put its rules in
  `asd14.components`, and its rules for a child's parts in `asd14.children`. The
  statement keeps the order when the module loads before the stylesheet
  - The why: `docs/decisions/10.ship-the-css-in-cascade-layers.md`
- Write the module's declarations, and compose no utility. A utility on the
  element then comes only from the caller, and wins. Stylelint fails a
  `composes … from global`, except `shadow` and `pxb-*`
  - Compose another module, eg.
    `composes: base from "../input/input.module.css"`

  ```css
  /* src/components/button/button.module.css */
  /* Fixes the order of the kit's layers, if this file loads first */
  @layer asd14.reset, asd14.tokens, asd14.html-elements, asd14.components, asd14.children, asd14.utilities;

  @layer asd14.components {
    .base {
      …
    }
  }
  ```

- Render another element through Base UI's `useRender`: the component takes a
  `render` element, eg. `<Button render={<a href="/docs" />}>`
  - The why: `docs/decisions/05.use-base-ui-as-behavior-library.md`

```tsx
// src/components/button/button.tsx
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import type { FC } from "react"

import css from "./button.module.css"
import { cn } from "../../utils/cn.js"

const Button: FC<ButtonProps> = ({
  ref,
  render,
  className,
  variant = "default",
  size = "md",
  ...props
}) =>
  useRender({
    defaultTagName: "button",
    render,
    ref,
    props: mergeProps<"button">(
      {
        className: cn(
          css["base"],
          css[`variant-${variant}`],
          css[`size-${size}`],
          className
        ),
        // A rendered element, eg. a link, takes no button type
        type: render ? undefined : "button",
      },
      props
    ),
  })
```

### 2. The name

```tsx
Button.displayName = "ASD14Button"

export { Button }
export type { ButtonProps, ButtonVariant, ButtonSize }
```

```ts
// src/components/index.ts
export * from "./button/button.js"
```

### 3. Cells

- Write the declarations of `font-mono` for the UI's text: the code font, one
  glyph per column and one line per row
- Set a block's height in rows and its side padding in columns. Center the label
  in its rows
- Draw the line of an element a caller can pad, eg. the root, as a border on a
  pseudo-element over its edge pixel. It takes no space, so a caller's `px-1`
  keeps whole cells. Never draw it with `background-color`: forced colors drop
  it
  - On an element only the component styles, subtract the border's width from
    the padding instead
  - The why: `docs/decisions/07a.draw-a-line-inside-the-cells.md`
- Draw a border only around a padding of one cell or more
- Draw a line inside a cell on the pixel of its Cell Lines glyph: `│` on pixel 3
  of the column, `─` on pixel 7 of the row
  - Eg. the line under the Tabs row:\
    `top: calc(100% + var(--asd14-unit-row) / 2 - var(--asd14-border-width-thin))`
  - The why: `docs/decisions/08.draw-lines-with-cell-lines.md`
- Center a block on whole columns, so each side keeps whole columns. Eg. Dialog
  sits at `left: round(down, 50dvw, var(--asd14-unit-column))`

```css
/* src/components/button/button.module.css */
.base {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: calc(2 * var(--asd14-unit-row)) calc(2 * var(--asd14-unit-column));
  font-family: var(--asd14-font-mono);
  font-size: var(--asd14-font-size-mono);
  line-height: var(--asd14-unit-row);
  font-weight: var(--asd14-font-weight-bold);
  cursor: pointer;
  white-space: nowrap;
  border: none;
}

/* The height sets the rows, the label centers in them */
.size-md {
  height: calc(2 * var(--asd14-unit-row));
  padding: 0 calc(2 * var(--asd14-unit-column));
}
```

### 4. Colors

- Each variant sets the component's own tokens from the roles, and `base` reads
  them
- Reuse a level-3 token before you add one

```css
.base {
  color: var(--asd14-button-fg);
  background-color: var(--asd14-button-bg);
}

.variant-default {
  composes: raised;
  --asd14-button-fg: var(--asd14-color-on-accent);
  --asd14-button-bg: var(--asd14-color-accent);
}
```

### 5. Hover

- Give a hover the background `--asd14-bg-hover`, and color its text with
  `--asd14-fg-hover`. A theme may change both

```css
.variant-ghost {
  --asd14-button-fg: var(--asd14-fg-primary);
  --asd14-button-bg: transparent;
}

.variant-ghost:hover {
  background-color: var(--asd14-bg-hover);
  color: var(--asd14-fg-hover);
}
```

### 6. Shape and shadow

- Round a border by 3px, `--asd14-radius-sm`, and its background with it. The
  `shadow` utility takes the element's corners
  - An element without a border stays square, eg. `Button`
  - A surface line, which only some themes draw, rounds with
    `--asd14-surface-radius`. The theme that draws the line sets it
  - A child on a rounded corner rounds that corner too, eg. a title row or a
    tab. It reads `--asd14-frame-radius`, which its `Box` sets, 0 without a
    border
  - Lines inside stay straight, eg. a table's inner lines or the Tabs row
  - Where one line runs on into another, the corner between them stays square,
    eg. a tab's left line into its Box
- Cast the shadow with `composes: shadow from global`. It starts at the outer
  edge of a 1px border. A component without one, or with its edge as an overlay,
  sets `--asd14-shadow-border-width: 0px`. A child scrolls, never the component
  - The utility sets `position: relative` in `asd14.utilities`, which beats a
    module's `position`. To place an element that casts the shadow, eg. a `Box`
    with `hasShadow`, position a wrapper of the component's own around it
  - The why: `docs/decisions/04.cast-turbo-pascal-shadow.md`
- Draw a component's background and title row with `Box`, eg. Callout and
  Disclosure. Box draws only the outermost border, so a nested `Box` shows by
  its background
- Draw a mark that repeats a state in CSS `content`, with `/ ""` so screen
  readers skip it, eg. the `▶` and `▼` of Disclosure

```css
/*
 * A raised button casts the shadow, and moves onto it while the user
 * presses it. Its edge draws over its outer pixels and takes no space
 */
.raised {
  composes: shadow from global;
  --asd14-shadow-border-width: 0px;
}

.raised::before {
  content: "";
  position: absolute;
  inset: 0;
  border: var(--asd14-border-width-thin) solid var(--asd14-button-bg);
  pointer-events: none;
}
```

### 7. Motion

- Animate inside `@media (prefers-reduced-motion: no-preference)`

```css
@media (prefers-reduced-motion: no-preference) {
  .base {
    transition: var(--asd14-transition-fast);
    transition-property: color, background-color, border-color, translate;
  }
}
```

## Verify

- [ ] The root's block margin reads the two vars, with the component's own space
      as the fallback, eg.
      `margin-block: var(--asd14-space-before, 0) var(--asd14-space-after, var(--asd14-unit-row))`
  - A component that draws a Markdown block takes that block's space, eg.
    `Table` takes the `table`'s. Any other takes none, from `reset.css`, and
    sets no margin
- [ ] A raw `margin` in the module places the component's own parts, or does
      pixel work
