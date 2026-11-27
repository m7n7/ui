import { CodeBlock } from "@asd14/ui"
import type { FC } from "react"

const Labels: FC = () => (
  <CodeBlock language="sh" labels={{ copy: "Kopiëren", copied: "Gekopieerd" }}>
    npm install @asd14/ui
  </CodeBlock>
)

export { Labels }
