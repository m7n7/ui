import { CodeBlock } from "@asd14/ui"
import { Example } from "@self/features/example/index.tsx"
import { ComponentTokens } from "@self/ui/component-tokens/index.tsx"
import { InlineCode } from "@self/ui/inline-code/index.tsx"
import { PageHeader } from "@self/ui/page-header/index.tsx"
import { findCommentSummary } from "@self/utils/source.ts"
import type { FC } from "react"

import { META } from "./meta.ts"
import codeBlockCss from "../../../../../src/ui/code-block/code-block.module.css?raw"
import codeBlockSource from "../../../../../src/ui/code-block/code-block.tsx?raw"

const CODE_BLOCK_SUMMARY = findCommentSummary(codeBlockSource, "CodeBlock")

const CodeBlockPage: FC = () => (
  <>
    <PageHeader title={META.title}>
      <InlineCode text={CODE_BLOCK_SUMMARY} />
    </PageHeader>
    <ComponentTokens modules={[codeBlockCss]} />
    <Example
      title="Languages"
      description="`language` sets the colors and the label, and `title` adds a file name after it."
      code={`
<CodeBlock title="save.tsx">
  {\`<Button onClick={save}>Save</Button>\`}
</CodeBlock>
<CodeBlock language="css" title="save.module.css">
  {".save {\\n  margin-left: auto;\\n}"}
</CodeBlock>
<CodeBlock language="sh">npm install @asd14/ui</CodeBlock>
`}>
      <div className="grid gap-1">
        <CodeBlock title="save.tsx">
          {`<Button onClick={save}>Save</Button>`}
        </CodeBlock>
        <CodeBlock language="css" title="save.module.css">
          {".save {\n  margin-left: auto;\n}"}
        </CodeBlock>
        <CodeBlock language="sh">npm install @asd14/ui</CodeBlock>
      </div>
    </Example>
    <Example
      title="TSX"
      description="Strings are green, tag names orange, attribute names yellow, the signs between them dim."
      code={`
<CodeBlock title="icons.tsx">
  {\`<InfoIcon label="Info" />\`}
</CodeBlock>
`}>
      <CodeBlock title="icons.tsx">
        {`<div className="flex items-center gap-2 font-mono">
  <InfoIcon label="Info" />
  <CheckIcon label="Check" />
  <AlertIcon label="Alert" />
</div>`}
      </CodeBlock>
    </Example>
  </>
)

export { CodeBlockPage }
