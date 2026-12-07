import { Button } from "@mtnt/ui"
import { useCopyToClipboard } from "@mtnt/ui/hooks"
import type { FC } from "react"

const Copy: FC = () => {
  const [isCopied, copy] = useCopyToClipboard() // [!code highlight]

  return (
    <div className="stack-1">
      <Button
        tone={isCopied ? "success" : "accent"}
        onClick={() => {
          void copy("npm i @mtnt/ui") // [!code highlight]
        }}>
        {isCopied ? "Copied" : "Copy"}
      </Button>
      <pre>{`isCopied ${String(isCopied)}`}</pre>
    </div>
  )
}

export { Copy }
