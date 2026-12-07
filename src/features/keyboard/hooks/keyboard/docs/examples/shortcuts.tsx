import { KeyboardLayer, useKeyboard } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const Counter: FC = () => {
  const [count, setCount] = useState(0)

  // [!code highlight:10]
  useKeyboard({
    "k,ArrowUp": {
      label: "Up",
      run: () => {
        setCount(current => current + 1)
      },
    },
    "j,ArrowDown": {
      label: "Down",
      run: () => {
        setCount(current => current - 1)
      },
    },
  })

  return <pre>{`count ${String(count).padStart(4)}`}</pre>
}

const Shortcuts: FC = () => (
  <KeyboardLayer name="counter" className="stack-1">
    <div className="border border-dashed border-primary text-center select-none py-2">
      Click here, then press k or j
    </div>
    <Counter />
  </KeyboardLayer>
)

export { Shortcuts }
