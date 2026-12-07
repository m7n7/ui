import { useWheelGesture } from "@asd14/ui/hooks"
import { useState } from "react"
import type { FC } from "react"

const Notch: FC = () => {
  const [count, setCount] = useState(0)
  const [isActive, ref] = useWheelGesture({
    shouldHandle: event => event.shiftKey, // [!code highlight]
    // [!code highlight:3]
    onNotch: direction => {
      setCount(current => current + direction)
    },
  })

  return (
    <div className="stack-1">
      <div
        ref={ref}
        className="border border-dashed border-primary text-center select-none py-2">
        Shift + wheel here
      </div>
      <pre>
        {`count    ${String(count).padStart(4)}
isActive ${String(isActive).padEnd(5)}`}
      </pre>
    </div>
  )
}

export { Notch }
