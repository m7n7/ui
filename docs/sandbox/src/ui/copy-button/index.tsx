import { Button, CheckIcon, CopyIcon } from "@asd14/ui"
import { useCopyToClipboard } from "@asd14/ui/hooks"
import type { FC } from "react"

type CopyButtonProps = {
  /** The text the button copies to the clipboard */
  text: string
}

/**
 * Inline ghost button that copies `text` to the clipboard. It draws
 * the copy icon, named "Copy", and a check icon, named "Copied", for 2
 * seconds after.
 *
 * @example
 * <CopyButton text="npm i @asd14/ui" />
 */
const CopyButton: FC<CopyButtonProps> = ({ text }) => {
  const [isCopied, copy] = useCopyToClipboard()

  return (
    <Button
      variant="ghost"
      size="inline"
      onClick={() => {
        void copy(text)
      }}>
      {isCopied ? (
        <CheckIcon aria-label="Copied" />
      ) : (
        <CopyIcon aria-label="Copy" />
      )}
    </Button>
  )
}

export { CopyButton }
export type { CopyButtonProps }
