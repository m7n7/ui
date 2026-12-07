import { CodeBlock } from "@asd14/ui"
import type { FC } from "react"

const MaxLines: FC = () => (
  <CodeBlock title="keys.ts" language="ts" maxLines={6}>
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

export { MaxLines }
