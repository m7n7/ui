import {
  KeyboardLayer,
  formatKey,
  useKeyboard,
  useKeyboardShortcuts,
} from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const Finder: FC = () => {
  const [count, setCount] = useState(0)

  useKeyboard({
    "/": {
      label: "Find in the list",
      run: () => {
        setCount(current => current + 1)
      },
    },
  })

  return <pre>{`found ${String(count).padStart(4)}`}</pre>
}

const PressNow: FC = () => {
  const shortcuts = useKeyboardShortcuts() // [!code highlight]

  return (
    <div className="stack-1">
      <KeyboardLayer name="finder" className="stack-1">
        <div className="border border-dashed border-primary text-center select-none py-2">
          Click here, then press /
        </div>
        <Finder />
      </KeyboardLayer>
      <pre>
        {shortcuts
          .map(
            ({ keys, label, layer }) =>
              `${keys
                .map(key => formatKey(key))
                .join(" ")
                .padEnd(10)} ${label.padEnd(17)} ${layer}`
          )
          .join("\n")}
      </pre>
    </div>
  )
}

export { PressNow }
