# Port from shadcn

A component the kit lacks, ported from shadcn/ui and redrawn on the grid. It is
not a copy: the port keeps the behavior and the anatomy, and rewrites the look.

<!-- sh41:
Sources:

- shadcn/ui registry: https://ui.shadcn.com/r/styles/new-york-v4/<name>.json,
  and `apps/v4/registry/new-york-v4/ui/<name>.tsx` in shadcn-ui/ui
- WAI-ARIA Authoring Practices Guide: https://www.w3.org/WAI/ARIA/apg/patterns/
-->

## Steps

1. Search the kit's exports. If the kit has it, eg. shadcn's Badge is `Tag`,
   stop. Otherwise read its registry file,
   `https://ui.shadcn.com/r/styles/new-york-v4/<name>.json`, then its keys in
   the WAI-ARIA pattern, `https://www.w3.org/WAI/ARIA/apg/patterns/`
2. Read its anatomy: the sections, the Radix parts behind them, the ARIA, the
   keys and the `data-*` state attributes
3. Take the Base UI component for each Radix part, eg. Base UI's `Dialog` for
   Radix's `Dialog`
4. Keep the ARIA, the required keys, the state attributes, and a title on every
   dialog
5. Remove the animations, the extra variants and sizes, the `dark:` classes, the
   opacity steps, `cva` and `tailwind-merge`
6. Map each Tailwind class to a utility or a token. The utilities share
   Tailwind's names, not its values: a column is 8px, a row 16px

   | Tailwind                                | @asd14/ui                                                  |
   | :-------------------------------------- | :--------------------------------------------------------- |
   | `px-2`, `gap-x-2`: 8px                  | one column: `px-1`, the column gap of `gap-1`              |
   | `py-4`, `gap-y-4`: 16px                 | one row: `py-1`, the row gap of `gap-1`                    |
   | `py-2`: 8px                             | half a row: none, or one row                               |
   | `rounded-md`: 6px                       | `--asd14-radius-sm` on a border, else none                 |
   | `shadow-*`                              | the `shadow` utility                                       |
   | `bg-background`                         | `--asd14-bg-primary`                                       |
   | `bg-popover`, `border`                  | `--asd14-bg-secondary`, `--asd14-line-primary`             |
   | `bg-accent`, `text-accent-foreground`   | `--asd14-bg-hover`, `--asd14-fg-hover`                     |
   | `bg-primary`, `text-primary-foreground` | `--asd14-color-accent`, `--asd14-color-on-accent`          |
   | `text-muted-foreground`                 | `--asd14-fg-tertiary`                                      |
   | `border-input`                          | no border: the background of a field, `--asd14-bg-overlay` |
   | `text-destructive`                      | `--asd14-color-error`                                      |
   | `ring-ring`                             | the focus ring of the element styles                       |

## Example: Dialog

The shadcn/ui Dialog renders Radix Dialog through a Portal, with an Overlay, a
Content with animations and a close icon, a Header, a Title, a Description and a
Footer. The kit's Dialog keeps the title, the content and the footer, on Base
UI's Dialog:

- A `Box` with a `reverse` title draws the window, and casts the shadow
- The shadow color, half opaque, dims the page, in place of the Overlay
- A Close button in the title row replaces the close icon

```tsx
// src/components/dialog/dialog.tsx
const Dialog: FC<DialogProps> = ({
  children,
  className,
  title,
  footer,
  hasCloseButton = true,
  isOpen,
  onChange,
}) => {
  // Portal into the nearest `PortalContainerProvider`, so the window inherits
  // the tokens around it
  const { container } = usePortalContainer()

  return (
    <BaseDialog.Root
      open={isOpen}
      onOpenChange={nextIsOpen => {
        onChange(nextIsOpen)
      }}>
      <BaseDialog.Portal container={container}>
        <BaseDialog.Backdrop className={css["backdrop"]} />
        <BaseDialog.Popup className={cn(css["base"], className)}>
          <Box
            className="px-1"
            title={
              <BaseDialog.Title className={css["title"]}>
                {title}
              </BaseDialog.Title>
            }
            titleVariant="reverse"
            toolbar={
              hasCloseButton ? (
                <BaseDialog.Close render={<Button variant="ghost" size="sm" />}>
                  Close
                </BaseDialog.Close>
              ) : undefined
            }
            hasShadow={true}>
            {children}
            {footer === undefined ? undefined : (
              <div className={css["footer"]}>
                <div className="flex items-center justify-end gap-2">{footer}</div>
              </div>
            )}
          </Box>
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  )
}
```

- The backdrop draws the shadow color at the shadow's opacity
- The window rounds its position to a cell of the viewport, so its lines stay on
  the grid

```css
/* src/components/dialog/dialog.module.css */
/* The shadow color over the page, half opaque, as the shadow draws it */
.backdrop {
  position: fixed;
  inset: 0;
  background-color: var(--asd14-shadow-color);
  opacity: var(--asd14-shadow-opacity);
}

.base {
  position: fixed;
  top: round(down, 50dvh, var(--asd14-unit-row));
  left: round(down, 50dvw, var(--asd14-unit-column));
  width: min(
    calc(64 * var(--asd14-unit-column)),
    round(down, 100dvw - 4 * var(--asd14-unit-column), var(--asd14-unit-column))
  );
  translate: round(down, -50%, var(--asd14-unit-column))
    round(down, -50%, var(--asd14-unit-row));
}
```
