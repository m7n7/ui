import { Box, Button } from "@asd14/ui"
import { useLocalState } from "@asd14/ui/hooks"
import type { FC } from "react"

const isNumber = (value: unknown): value is number => typeof value === "number"

const NUMBER_PROPS = { isValid: isNumber, defaultValue: 0 }

const Counter: FC<{ title: string }> = ({ title }) => {
  // [!code highlight:4]
  const [count, setCount] = useLocalState(
    "docs-use-local-state-share",
    NUMBER_PROPS
  )

  return (
    <Box title={title}>
      <div className="stack-1">
        <Button
          onClick={() => {
            setCount(count + 1)
          }}>
          Count
        </Button>
        <pre>{`count ${String(count).padStart(5)}`}</pre>
      </div>
    </Box>
  )
}

const Share: FC = () => (
  <div className="grid grid-cols-2 gap-2">
    <Counter title="First" />
    <Counter title="Second" />
  </div>
)

export { Share }
