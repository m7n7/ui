import { CodeBlock } from "@mtnt/ui"
import type { FC } from "react"

const Labels: FC = () => (
  <CodeBlock language="sh" labels={{ copy: "Kopiëren", copied: "Gekopieerd" }}>
    npm install @mtnt/ui
  </CodeBlock>
)

export { Labels }
