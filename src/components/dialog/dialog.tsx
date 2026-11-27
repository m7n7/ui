import { Dialog as BaseDialog } from "@base-ui/react/dialog"
import type { FC, ReactNode } from "react"

import css from "./dialog.module.css"
import { DIALOG_LABELS } from "./labels.js"
import type { DialogLabels } from "./labels.js"
import { usePortalContainer } from "../../hooks/portal/hook.js"
import { cn } from "../../utils/cn.js"
import { Box } from "../box/box.js"
import { Button } from "../button/button.js"

type DialogProps = {
  /** The content of the window, under the title */
  children: ReactNode
  className?: string
  /** Names the window, in a block in its top line. Screen readers read it as the dialog's name */
  title: ReactNode
  /** Shows at the bottom, under a line, with its buttons at the end, eg. `Button`s */
  footer?: ReactNode
  /**
   * Whether the title row shows a Close button
   *
   * @default true
   */
  hasCloseButton?: boolean
  /** Whether the window shows */
  isOpen: boolean
  /** Dialog calls it with `false` on Esc, a click outside or Close, and with `true` when a trigger opens it */
  onChange: (isOpen: boolean) => void
  /**
   * The strings Dialog writes on its own, eg. in the language of the page.
   * Each one left out keeps its default, from `DIALOG_LABELS`
   */
  labels?: Partial<DialogLabels>
}

/**
 * Modal window in the middle of the viewport, on the grid. It draws a Box with
 * the title in its top line and a Close button, and casts the shadow solid.
 * Dots of the shadow color dim the page behind it. Base UI owns the keys, the
 * focus trap and the ARIA. A `footer` adds a line and a row of buttons under
 * the content.
 *
 * @example
 * <Dialog
 *   title="Settings"
 *   isOpen={isOpen}
 *   onChange={setIsOpen}
 *   hasCloseButton={false}
 *   footer={<Button onClick={() => setIsOpen(false)}>Close</Button>}>
 *   <Checkbox>Show the grid</Checkbox>
 * </Dialog>
 */
const Dialog: FC<DialogProps> = ({
  children,
  className,
  title,
  footer,
  hasCloseButton = true,
  isOpen,
  onChange,
  labels,
}) => {
  const { close } = { ...DIALOG_LABELS, ...labels }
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
                  {close}
                </BaseDialog.Close>
              ) : undefined
            }
            hasShadow={true}>
            {children}
            {footer === undefined ? undefined : (
              <div className={css["footer"]}>
                <div className="flex items-center justify-end gap-2">
                  {footer}
                </div>
              </div>
            )}
          </Box>
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  )
}

Dialog.displayName = "ASD14Dialog"

export { Dialog }
export type { DialogProps }
