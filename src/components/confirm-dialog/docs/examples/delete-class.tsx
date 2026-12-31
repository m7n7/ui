import { Button, ConfirmDialog } from "@mtnt/ui"
import { useState } from "react"
import type { FC } from "react"

const DeleteClass: FC = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isDeleted, setIsDeleted] = useState(false)

  return (
    <>
      <Button
        variant="secondary"
        disabled={isDeleted}
        onClick={() => {
          setIsOpen(true)
        }}>
        {isDeleted ? "Deleted" : "Delete Person"}
      </Button>
      <ConfirmDialog
        title="Delete the class Person?"
        confirmLabel="Delete"
        tone="error"
        isOpen={isOpen}
        onChange={setIsOpen}
        onConfirm={() => {
          setIsDeleted(true)
        }}>
        This deletes its 3 links too.
      </ConfirmDialog>
    </>
  )
}

export { DeleteClass }
