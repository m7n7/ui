import { Button } from "@asd14/ui"
import { useControlledState } from "@asd14/ui/hooks"
import type { FC } from "react"

type CounterProps = {
  value?: number
  onChange?: (value: number) => void
}

const Counter: FC<CounterProps> = props => {
  const { value, onChange } = props
  // [!code highlight:3]
  const [count, setCount] = useControlledState(value, {
    isControlled: "value" in props,
    defaultValue: 0,
    onChange,
  })

  return (
    <div className="flex items-center gap-2">
      <Button
        size="sm"
        onClick={() => {
          setCount(previous => previous + 1)
        }}>
        Add 1
      </Button>
      <span>{String(count).padStart(3)}</span>
    </div>
  )
}

const Uncontrolled: FC = () => (
  <div className="stack-1">
    <Counter />
  </div>
)

export { Uncontrolled }
