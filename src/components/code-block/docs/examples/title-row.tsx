import { CodeBlock } from "@asd14/ui"
import type { FC } from "react"

const TitleRow: FC = () => (
  <div className="stack-1">
    <CodeBlock title="save.tsx" hasTitleRow={false}>
      {`<Button onClick={save}>Save</Button>`}
    </CodeBlock>
    <CodeBlock title="save.module.css" language="css" hasTitleRow={false}>
      {`.save {
  margin-left: auto;
}`}
    </CodeBlock>
    <CodeBlock title="install.sh" language="sh" hasTitleRow={false}>
      npm install @asd14/ui
    </CodeBlock>
  </div>
)

export { TitleRow }
