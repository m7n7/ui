import { useDragGesture } from "@asd14/ui/hooks"
import { useState } from "react"
import type { FC } from "react"

const StartAndEnd: FC = () => {
  const [startCount, setStartCount] = useState(0)
  const [last, setLast] = useState({ dx: 0, dy: 0 })
  const [, ref] = useDragGesture({
    // [!code highlight:7]
    onStart: () => {
      setStartCount(count => count + 1)
    },
    onMove: () => undefined,
    onEnd: delta => {
      setLast(delta)
    },
  })

  return (
    <div className="stack-1">
      <div
        ref={ref}
        className="border border-dashed border-primary text-center select-none py-2">
        Drag here, then let go
      </div>
      <pre>
        {`starts  ${String(startCount).padStart(5)}
last dx ${String(Math.round(last.dx)).padStart(5)}
last dy ${String(Math.round(last.dy)).padStart(5)}`}
      </pre>
    </div>
  )
}

export { StartAndEnd }
