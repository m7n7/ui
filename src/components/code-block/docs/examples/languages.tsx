import { CodeBlock } from "@mtnt/ui"
import type { FC } from "react"

const Languages: FC = () => (
  <>
    <CodeBlock title="save.tsx">
      {`<Button onClick={save}>Save</Button>`}
    </CodeBlock>
    <CodeBlock language="css" title="save.module.css">
      {".save {\n  margin-left: auto;\n}"}
    </CodeBlock>
    <CodeBlock language="sh">npm install @mtnt/ui</CodeBlock>
  </>
)

export { Languages }
