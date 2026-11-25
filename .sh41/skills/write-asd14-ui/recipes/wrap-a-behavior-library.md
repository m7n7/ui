# Wrap a behavior library

A component whose behavior Base UI handles: the keys, the focus and the ARIA. A
CSS module styles it. The kit wraps Base UI, so an app never imports it.

<!-- sh41:
Checked against @base-ui/react 1.9.0, in November 2026
-->

## Steps

1. Take the Base UI component that handles the behavior, eg. `Collapsible` for a
   disclosure
2. Pass its state and its handler under the kit's names, eg. `isOpen`,
   `defaultIsOpen` and `onChange`
3. Style the state attributes Base UI sets, eg. `data-panel-open`, in the module

## Example: Disclosure

Base UI's Collapsible handles the keys, the focus and the ARIA. `Box` draws the
background and the title row.

```tsx
// src/components/disclosure/disclosure.tsx
import { Collapsible } from "@base-ui/react/collapsible"
import type { FC, ReactNode } from "react"

import css from "./disclosure.module.css"
import { cn } from "../../utils/cn.js"
import { Box } from "../box/box.js"

type DisclosureProps = {
  /** The body, shown while the disclosure is open */
  children: ReactNode
  className?: string
  /** Text of the one-row summary, after the `▶` or `▼` */
  title: string
  /** Whether the body shows. Pass it with `onChange` */
  isOpen?: boolean
  /**
   * Whether the body shows at first, when the disclosure keeps its own state
   *
   * @default false
   */
  defaultIsOpen?: boolean
  /** Disclosure calls it with the new state when the user opens or closes the body */
  onChange?: (isOpen: boolean) => void
}

const Disclosure: FC<DisclosureProps> = ({
  children,
  className,
  title,
  isOpen,
  defaultIsOpen = false,
  onChange,
}) => (
  <Collapsible.Root
    className={cn(css["base"], className)}
    open={isOpen}
    defaultOpen={defaultIsOpen}
    onOpenChange={onChange}>
    <Box
      title={
        <Collapsible.Trigger className={css["summary"]}>
          <span className={css["title"]}>{title}</span>
        </Collapsible.Trigger>
      }>
      {/* Base UI unmounts the panel while closed, so the Box hides its body */}
      <Collapsible.Panel className={css["body"]}>{children}</Collapsible.Panel>
    </Box>
  </Collapsible.Root>
)

Disclosure.displayName = "ASD14Disclosure"
```

- The summary's mark shows the state Base UI sets on the trigger

```css
/* src/components/disclosure/disclosure.module.css */
/* `/ ""` keeps the mark out of the name screen readers read */
.summary::before {
  content: "▶" / "";
  font-weight: var(--asd14-font-weight-regular);
  color: var(--asd14-fg-tertiary);
}

.summary[data-panel-open]::before {
  content: "▼" / "";
}

.summary:hover {
  background-color: var(--asd14-color-hover);
  color: var(--asd14-color-on-hover);
}
```
