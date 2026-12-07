import { useWheelGesture } from "@asd14/ui/hooks"
import { useState } from "react"
import type { FC } from "react"

const Distance: FC = () => {
  const [total, setTotal] = useState(0)
  const [endCount, setEndCount] = useState(0)
  const [, ref] = useWheelGesture({
    // [!code highlight:7]
    endDelay: 500,
    onWheel: delta => {
      setTotal(current => current + delta)
    },
    onEnd: () => {
      setEndCount(count => count + 1)
    },
  })

  return (
    <div className="stack-1">
      <div
        ref={ref}
        className="border border-dashed border-primary text-center select-none py-2">
        Wheel here
      </div>
      <pre>
        {`total ${String(Math.round(total)).padStart(6)}
ends  ${String(endCount).padStart(6)}`}
      </pre>
    </div>
  )
}

export { Distance }
