import { Button, KeyboardLayer, useKeyboard } from "@asd14/ui"
import { useEffect, useState } from "react"
import type { FC } from "react"

const Editor: FC = () => {
  const [{ path, isActive }, activate] = useKeyboard() // [!code highlight]

  // [!code highlight:3]
  useEffect(() => {
    activate()
  }, [activate])

  return (
    <pre>
      {`path     ${path.join(".")}
isActive ${String(isActive)}`}
    </pre>
  )
}

const Activate: FC = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="stack-1">
      <Button
        onClick={() => {
          setIsOpen(!isOpen)
        }}>
        {isOpen ? "Close the editor" : "Open the editor"}
      </Button>
      {isOpen && (
        <KeyboardLayer
          name="editor"
          className="border border-dashed border-primary select-none px-1">
          <Editor />
        </KeyboardLayer>
      )}
    </div>
  )
}

export { Activate }
