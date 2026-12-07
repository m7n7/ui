import { useEffect, useState } from "react"

const COPIED_DURATION_MS = 2000

type UseCopyToClipboardResult = readonly [
  /** Whether the last copy happened in the last 2 seconds */
  isCopied: boolean,
  /** Copy the text. It rejects, and `isCopied` stays false, if the browser refuses */
  copy: (text: string) => Promise<void>,
]

/**
 * Copy text to the clipboard, and report the copy for 2 seconds, eg. to swap
 * a copy icon for a check.
 *
 * @example
 * const [isCopied, copy] = useCopyToClipboard()
 *
 * <button type="button" onClick={() => void copy("npm i @asd14/ui")}>
 *   {isCopied ? "Copied" : "Copy"}
 * </button>
 *
 * @see {@link CopyButton} for an icon button that copies a text
 */
const useCopyToClipboard = (): UseCopyToClipboardResult => {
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

  const copy = async (text: string) => {
    await navigator.clipboard.writeText(text)
    setIsCopied(true)
  }

  return [isCopied, copy] as const
}

export { useCopyToClipboard }
export type { UseCopyToClipboardResult }
