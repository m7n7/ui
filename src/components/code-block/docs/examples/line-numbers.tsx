import { CodeBlock } from "@asd14/ui"
import type { FC } from "react"

const LineNumbers: FC = () => (
  <CodeBlock title="counter.tsx" hasLineNumbers={true}>
    {`const Counter: FC = () => {
  const [count, setCount] = useState(0)

  return <Button onClick={() => setCount(count + 1)}>{count}</Button>
}`}
  </CodeBlock>
)

export { LineNumbers }
