import { Button } from "@asd14/ui"
import { useControlledState } from "@asd14/ui/hooks"
import { useState } from "react"
import type { FC } from "react"

type CounterProps = {
  onChange?: (value: number) => void
}

const Counter: FC<CounterProps> = props => {
  const { onChange } = props
  const [count, setCount] = useControlledState(undefined, {
    isControlled: false,
    defaultValue: 0,
    onChange,
  })

  return (
    <div className="flex items-center gap-2">
      <Button
        size="sm"
        onClick={() => {
          // [!code highlight:2]
          setCount(previous => previous + 1)
          setCount(previous => previous + 1)
        }}>
        Add 2
      </Button>
      <Button
        size="sm"
        variant="secondary"
        onClick={() => {
          setCount(count) // [!code highlight]
        }}>
        Set the same value
      </Button>
      <span>{String(count).padStart(3)}</span>
    </div>
  )
}

const Batch: FC = () => {
  const [calls, setCalls] = useState<number[]>([])

  return (
    <div className="stack-1">
      <Counter
        onChange={value => {
          setCalls(previous => [...previous, value])
        }}
      />
      <pre>{`onChange got [${calls.join(", ")}]`}</pre>
    </div>
  )
}

export { Batch }
