import { useDragGesture, useElementSize, useMergedRef } from "@asd14/ui/hooks"
import { useState } from "react"
import type { FC } from "react"

const TwoHooks: FC = () => {
  const [delta, setDelta] = useState({ dx: 0, dy: 0 })
  const [size, sizeRef] = useElementSize()
  const [, dragRef] = useDragGesture({ onMove: setDelta })
  const ref = useMergedRef(sizeRef, dragRef) // [!code highlight]

  return (
    <div className="stack-1">
      <div
        ref={ref}
        className="border border-dashed border-primary text-center select-none py-2"
        // eslint-disable-next-line react/forbid-dom-props -- a box the user resizes from its corner
        style={{
          resize: "horizontal",
          overflow: "hidden",
          touchAction: "none",
        }}>
        Drag here, or resize from the corner
      </div>
      <pre>
        {`width ${String(Math.round(size.width)).padStart(5)}
dx    ${String(Math.round(delta.dx)).padStart(5)}`}
      </pre>
    </div>
  )
}

export { TwoHooks }
