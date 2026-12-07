import { useDragGesture } from "@asd14/ui/hooks"
import { useState } from "react"
import type { FC } from "react"

const Button: FC = () => {
  const [delta, setDelta] = useState({ dx: 0, dy: 0 })
  const [isDragging, ref] = useDragGesture({
    button: 1, // [!code highlight]
    onMove: setDelta,
  })

  return (
    <div className="stack-1">
      <div
        ref={ref}
        className="border border-dashed border-primary text-center select-none py-2">
        Drag here with the middle button
      </div>
      <pre>
        {`dx         ${String(Math.round(delta.dx)).padStart(5)}
dy         ${String(Math.round(delta.dy)).padStart(5)}
isDragging ${String(isDragging).padStart(5)}`}
      </pre>
    </div>
  )
}

export { Button }
