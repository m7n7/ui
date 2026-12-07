import {
  Button,
  DescriptionList,
  Dialog,
  formatKey,
  useKeyboardShortcuts,
} from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const HelpDialog: FC = () => {
  const [isOpen, setIsOpen] = useState(false)
  const shortcuts = useKeyboardShortcuts() // [!code highlight]

  return (
    <>
      <Button
        onClick={() => {
          setIsOpen(true)
        }}>
        Keys
      </Button>
      <Dialog title="Keys" isOpen={isOpen} onChange={setIsOpen}>
        <DescriptionList
          layout="indented"
          items={shortcuts.map(({ keys, label }) => ({
            term: <kbd>{keys.map(key => formatKey(key)).join(" ")}</kbd>,
            details: label,
          }))}
        />
      </Dialog>
    </>
  )
}

export { HelpDialog }
