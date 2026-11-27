import { CodeBlock } from "@asd14/ui"
import type { FC } from "react"

const Languages: FC = () => (
  <>
    <CodeBlock title="save.tsx">
      {`<Button onClick={save}>Save</Button>`}
    </CodeBlock>
    <CodeBlock language="css" title="save.module.css">
      {".save {\n  margin-left: auto;\n}"}
    </CodeBlock>
    <CodeBlock language="sh">npm install @asd14/ui</CodeBlock>
  </>
)

export { Languages }
