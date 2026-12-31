import type { FC, ReactNode } from "react"

import { CONFIRM_DIALOG_LABELS } from "./labels.js"
import type { ConfirmDialogLabels } from "./labels.js"
import { Button } from "../button/button.js"
import type { ButtonProps } from "../button/button.js"
import { Dialog } from "../dialog/dialog.js"

type ConfirmDialogProps = {
  /** What happens once the user confirms, eg. what they lose */
  children: ReactNode
  /** The question, eg. "Reset the board?" */
  title: ReactNode
  /** The verb on the button that confirms, eg. "Reset" */
  confirmLabel: string
  /**
   * The color of the button that confirms, eg. `error` for one that deletes
   *
   * @default "accent"
   */
  tone?: ButtonProps["tone"]
  /** Whether the window shows */
  isOpen: boolean
  /** Called with `false` when the window closes: on both buttons, on Esc and on a click outside */
  onChange: (isOpen: boolean) => void
  /** Called once the user confirms */
  onConfirm: () => void
  /**
   * The strings ConfirmDialog renders. Useful for i18n and screen readers. A key left
   * out uses its English default, from `CONFIRM_DIALOG_LABELS`
   */
  labels?: Partial<ConfirmDialogLabels>
}

/**
 * A window that asks the user before an action runs, eg. one they cannot undo. It has
 * two buttons, one to cancel and one that names the action.
 *
 * The button to cancel takes the focus first, so Enter does not run the action.
 *
 * @example
 * <ConfirmDialog
 *   title="Reset the board?"
 *   confirmLabel="Reset"
 *   tone="error"
 *   isOpen={isOpen}
 *   onChange={setIsOpen}
 *   onConfirm={resetBoard}>
 *   This deletes your changes.
 * </ConfirmDialog>
 *
 * @see {@link Dialog} for a window with other content, eg. a form
 */
const ConfirmDialog: FC<ConfirmDialogProps> = ({
  children,
  title,
  confirmLabel,
  tone,
  isOpen,
  onChange,
  onConfirm,
  labels,
}) => {
  const { cancel } = { ...CONFIRM_DIALOG_LABELS, ...labels }

  return (
    <Dialog
      title={title}
      isOpen={isOpen}
      onChange={onChange}
      hasCloseButton={false}
      footer={
        <>
          <Button
            variant="secondary"
            onClick={() => {
              onChange(false)
            }}>
            {cancel}
          </Button>
          <Button
            tone={tone}
            onClick={() => {
              onConfirm()
              onChange(false)
            }}>
            {confirmLabel}
          </Button>
        </>
      }>
      {children}
    </Dialog>
  )
}

ConfirmDialog.displayName = "MTNTConfirmDialog"

export { ConfirmDialog }
export type { ConfirmDialogProps }
