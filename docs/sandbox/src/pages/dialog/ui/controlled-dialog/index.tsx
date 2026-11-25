import { Button, Dialog } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

/**
 * A Dialog the page controls, opened by a Button, with a destructive and a
 * cancel action in the body.
 *
 * @example
 * <ControlledDialog />
 */
const ControlledDialog: FC = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <Button
        variant="outline"
        onClick={() => {
          setIsOpen(true)
        }}>
        Open
      </Button>
      <Dialog title="Delete class" isOpen={isOpen} onChange={setIsOpen}>
        <p className="font-mono">Delete the class Person and its 3 links?</p>
        <div className="flex gap-2">
          <Button
            variant="destructive"
            onClick={() => {
              setIsOpen(false)
            }}>
            Delete
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              setIsOpen(false)
            }}>
            Cancel
          </Button>
        </div>
      </Dialog>
    </>
  )
}

export { ControlledDialog }
