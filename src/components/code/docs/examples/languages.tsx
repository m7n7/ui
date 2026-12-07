import { Code } from "@asd14/ui"
import type { FC } from "react"

const Languages: FC = () => (
  <ul>
    <li>
      {/* [!code highlight] */}
      <Code>{"(event: WheelEvent) => boolean"}</Code>, a TypeScript type
    </li>
    <li>
      <Code language="css">color: var(--asd14-syntax-keyword)</Code>, a CSS
      declaration
    </li>
    <li>
      <Code language="sh">npm i @asd14/ui</Code>, a command
    </li>
  </ul>
)

export { Languages }
