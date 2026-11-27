import { CodeBlock } from "@asd14/ui"
import type { FC } from "react"

const Tsx: FC = () => (
  <CodeBlock title="icons.tsx">
    {`<div className="flex items-center gap-2 font-mono">
  <InfoIcon aria-label="Info" />
  <CheckIcon aria-label="Check" />
  <AlertIcon aria-label="Alert" />
</div>`}
  </CodeBlock>
)

export { Tsx }
