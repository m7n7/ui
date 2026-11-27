# Add an icon

An Octicon the kit lacks, as its own SVG component. It is not a glyph: Cell
Lines and the code or prose font draw those.

## Steps

1. Find the 16px Octicon, eg. `copy`
2. Copy its paths from `@primer/octicons`, installed in a scratch folder. Add no
   icon package to the kit
3. Create `src/components/icon/ui/octicons/<name>-icon.tsx`, where `Icon` draws
   the paths. A brand logo from Simple Icons goes in `ui/simple-icons/` instead
4. Export it from `src/components/icon/index.ts`
5. Add it to `OCTICONS`, the list of the Icons page, in
   `src/components/icon/docs/ui/octicons/index.tsx`

- Keep each source's license next to its icons, eg. `OCTICONS-LICENSE.txt`
- The why of one file per icon:
  `docs/decisions/09.draw-icons-as-svg-components.md`

## Example: CopyIcon

```tsx
// src/components/icon/ui/octicons/copy-icon.tsx
import type { FC } from "react"

import { Icon } from "../icon.js"
import type { OcticonProps } from "../icon.js"

/**
 * Draw the Octicon `copy` as an inline SVG.
 *
 * Path from @primer/octicons, MIT, see ./OCTICONS-LICENSE.txt
 *
 * @example
 * <CopyIcon aria-label="Copy" />
 */
const CopyIcon: FC<OcticonProps> = props => (
  <Icon {...props}>
    <path d="M0 6.75C0 5.784.784 5 1.75 5h1.5a.75.75 0 0 1 0 1.5h-1.5a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-1.5a.75.75 0 0 1 1.5 0v1.5A1.75 1.75 0 0 1 9.25 16h-7.5A1.75 1.75 0 0 1 0 14.25Z" />
    <path d="M5 1.75C5 .784 5.784 0 6.75 0h7.5C15.216 0 16 .784 16 1.75v7.5A1.75 1.75 0 0 1 14.25 11h-7.5A1.75 1.75 0 0 1 5 9.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z" />
  </Icon>
)

CopyIcon.displayName = "ASD14CopyIcon"

export { CopyIcon }
```

```ts
// src/components/icon/index.ts
export * from "./ui/octicons/copy-icon.js"
```
