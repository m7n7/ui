import type { FC } from "react"

import css from "./copy-button.module.css"
import { COPY_BUTTON_LABELS } from "./labels.js"
import type { CopyButtonLabels } from "./labels.js"
import { useCopyToClipboard } from "../../hooks/copy-to-clipboard/hook.js"
import { cn } from "../../utils/cn.js"
import { Button } from "../button/button.js"
import { CheckIcon, CopyIcon } from "../icon/index.js"

type CopyButtonProps = {
  /** The text the button copies to the clipboard */
  text: string
  /**
   * `icon` is 4 columns by 2 rows, as Button's `icon` size. `inline` is one row
   * high, for a button inside a line of text
   *
   * @default "icon"
   */
  size?: "icon" | "inline"
  /**
   * The strings CopyButton renders. Useful for i18n and screen readers. A key
   * left out uses its English default, from `COPY_BUTTON_LABELS`
   */
  labels?: Partial<CopyButtonLabels>
  className?: string
}

/**
 * An icon button that copies `text` to the clipboard. A copy turns it into a
 * green check for 2 seconds.
 *
 * @example
 * <CopyButton text="npm i @asd14/ui" />
 *
 * @see {@link Button} for an action other than copying
 * @see {@link CodeBlock} for a block of code that comes with a CopyButton
 */
const CopyButton: FC<CopyButtonProps> = ({
  text,
  size = "icon",
  labels,
  className,
}) => {
  const { copy: copyLabel, copied } = { ...COPY_BUTTON_LABELS, ...labels }
  const [isCopied, copy] = useCopyToClipboard()

  return (
    <Button
      className={cn(css["base"], className)}
      variant="ghost"
      size={size}
      tone={isCopied ? "success" : "accent"}
      onClick={() => {
        void copy(text)
      }}>
      {isCopied ? (
        <CheckIcon aria-label={copied} />
      ) : (
        <CopyIcon aria-label={copyLabel} />
      )}
    </Button>
  )
}

CopyButton.displayName = "ASD14CopyButton"

export { CopyButton }
export type { CopyButtonProps }
