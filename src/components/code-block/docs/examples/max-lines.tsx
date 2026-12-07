import { CodeBlock } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const MaxLines: FC = () => {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <CodeBlock
      title="keys.ts"
      language="ts"
      maxLines={6}
      isExpanded={isExpanded}
      onChange={setIsExpanded}>
      {`const KEYS = {
  home: "h",
  zoomIn: "+",
  zoomOut: "-",
  turnLeft: "q",
  turnRight: "e",
  panUp: "w",
  panLeft: "a",
  panDown: "s",
  panRight: "d",
  select: "Enter",
  cancel: "Escape",
}`}
    </CodeBlock>
  )
}

export { MaxLines }
