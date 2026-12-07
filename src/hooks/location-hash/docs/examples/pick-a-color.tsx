import { Button, Code } from "@mtnt/ui"
import { useLocationHash } from "@mtnt/ui/hooks"
import type { FC } from "react"

const COLORS = ["red", "blue"] as const

const PickAColor: FC = () => {
  const hash = useLocationHash()

  const pick = (color: string) => {
    window.history.replaceState(window.history.state, "", `#${color}`)
    window.dispatchEvent(new HashChangeEvent("hashchange")) // [!code highlight]
  }

  return (
    <div className="stack-1">
      <div className="flex gap-1">
        {COLORS.map(color => (
          <Button
            key={color}
            onClick={() => {
              pick(color)
            }}>
            {color}
          </Button>
        ))}
      </div>
      <p>
        The hash: <Code>{hash === "" ? "none" : hash}</Code>
      </p>
    </div>
  )
}

export { PickAColor }
