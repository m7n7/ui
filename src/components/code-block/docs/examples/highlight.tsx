import { CodeBlock } from "@asd14/ui"
import type { FC } from "react"

// One string per line, so the marks stay in this file's own code
const CODE = [
  "const Counter: FC = () => {",
  "  const [count, setCount] = useState(0) // [!code highlight]",
  "",
  "  return (",
  "    <Button onClick={() => setCount(count + 1)}>",
  "      {count} {/* [!code highlight] */}",
  "    </Button>",
  "  )",
  "}",
].join("\n")

const Highlight: FC = () => <CodeBlock title="counter.tsx">{CODE}</CodeBlock>

export { Highlight }
