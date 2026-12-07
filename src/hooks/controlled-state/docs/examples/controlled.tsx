import { Button } from "@asd14/ui"
import { useControlledState } from "@asd14/ui/hooks"
import { useState } from "react"
import type { FC } from "react"

type CounterProps = {
  value?: number
  onChange?: (value: number) => void
}

const Counter: FC<CounterProps> = props => {
  const { value, onChange } = props
  const [count, setCount] = useControlledState(value, {
    isControlled: "value" in props, // [!code highlight]
    defaultValue: 0,
    onChange, // [!code highlight]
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

const Controlled: FC = () => {
  const [total, setTotal] = useState(10)

  return (
    <div className="stack-1">
      <Counter value={total} onChange={setTotal} /> {/* [!code highlight] */}
      <div className="flex items-center gap-2">
        <Button
          size="sm"
          variant="secondary"
          onClick={() => {
            setTotal(0)
          }}>
          Reset from the parent
        </Button>
      </div>
      <pre>{`parent holds ${String(total).padStart(3)}`}</pre>
    </div>
  )
}

export { Controlled }
