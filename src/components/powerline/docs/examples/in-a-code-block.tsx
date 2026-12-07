import { CodeBlock } from "@mtnt/ui"
import type { FC } from "react"

const InACodeBlock: FC = () => (
  <CodeBlock language="css" title="index.css">
    {"body { margin: 0 }"}
  </CodeBlock>
)

export { InACodeBlock }
