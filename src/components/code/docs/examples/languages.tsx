import { Code } from "@mtnt/ui"
import type { FC } from "react"

const Languages: FC = () => (
  <ul>
    <li>
      {/* [!code highlight] */}
      <Code>{"(event: WheelEvent) => boolean"}</Code>, a TypeScript type
    </li>
    <li>
      <Code language="css">color: var(--mtnt-syntax-keyword)</Code>, a CSS
      declaration
    </li>
    <li>
      <Code language="sh">npm i @mtnt/ui</Code>, a command
    </li>
  </ul>
)

export { Languages }
