import { Button } from "@asd14/ui"
import { useLocalState } from "@asd14/ui/hooks"
import type { FC } from "react"

const isCount = (value: unknown): value is number => typeof value === "number"

const COUNT_PROPS = { isValid: isCount, defaultValue: 0 }

const Persist: FC = () => {
  // [!code highlight:4]
  const [count, setCount] = useLocalState(
    "docs-use-local-state-persist",
    COUNT_PROPS
  )

  return (
    <div className="stack-1">
      <Button
        onClick={() => {
          setCount(count + 1)
        }}>
        Count
      </Button>
      <pre>{`count ${String(count).padStart(5)}`}</pre>
    </div>
  )
}

export { Persist }
