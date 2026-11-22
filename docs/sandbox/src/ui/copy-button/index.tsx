import { Button, CheckIcon, CopyIcon } from "@asd14/ui"
import { useEffect, useState } from "react"
import type { FC } from "react"

const COPIED_DURATION_MS = 2000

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
  const [isCopied, setIsCopied] = useState(false)

  useEffect(() => {
    if (!isCopied) {
      return
    }

    const timeout = setTimeout(() => {
      setIsCopied(false)
    }, COPIED_DURATION_MS)

    return () => {
      clearTimeout(timeout)
    }
  }, [isCopied])

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text)
    setIsCopied(true)
  }

  return (
    <Button
      variant="ghost"
      size="inline"
      onClick={() => {
        void handleCopy()
      }}>
      {isCopied ? <CheckIcon label="Copied" /> : <CopyIcon label="Copy" />}
    </Button>
  )
}

export { CopyButton }
export type { CopyButtonProps }
