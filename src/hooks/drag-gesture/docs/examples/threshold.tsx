import { Button } from "@asd14/ui"
import { useDragGesture } from "@asd14/ui/hooks"
import { useState } from "react"
import type { FC } from "react"

const Threshold: FC = () => {
  const [clickCount, setClickCount] = useState(0)
  const [dragCount, setDragCount] = useState(0)
  const [, ref] = useDragGesture({
    threshold: 16, // [!code highlight]
    onMove: () => undefined,
    onEnd: () => {
      setDragCount(count => count + 1)
    },
  })

  return (
    <div className="stack-1">
      <Button
        ref={ref}
        onClick={() => {
          setClickCount(count => count + 1)
        }}>
        Click, or drag 16px
      </Button>
      <pre>
        {`clicks ${String(clickCount).padStart(5)}
drags  ${String(dragCount).padStart(5)}`}
      </pre>
    </div>
  )
}

export { Threshold }
