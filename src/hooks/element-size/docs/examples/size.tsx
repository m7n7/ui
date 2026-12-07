import { useElementSize } from "@asd14/ui/hooks"
import type { FC } from "react"

const Size: FC = () => {
  const [{ width, height }, ref] = useElementSize() // [!code highlight]

  return (
    <div className="stack-1">
      <div
        ref={ref}
        className="border border-dashed border-primary select-none"
        // eslint-disable-next-line react/forbid-dom-props -- a box of whole cells that the user resizes
        style={{
          width: "calc(24 * var(--asd14-unit-column))",
          height: "calc(4 * var(--asd14-unit-row))",
          resize: "both",
          overflow: "hidden",
        }}>
        Drag the corner
      </div>
      <pre>
        {`width  ${String(Math.round(width)).padStart(4)}
height ${String(Math.round(height)).padStart(4)}`}
      </pre>
    </div>
  )
}

export { Size }
