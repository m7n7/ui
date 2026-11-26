import { Button, Dialog } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

/**
 * A Dialog the page controls, with its buttons in the `footer` and no Close
 * button in the title row.
 *
 * @example
 * <FooterDialog />
 */
const FooterDialog: FC = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <Button
        variant="secondary"
        onClick={() => {
          setIsOpen(true)
        }}>
        Open
      </Button>
      <Dialog
        title="Rename class"
        isOpen={isOpen}
        onChange={setIsOpen}
        hasCloseButton={false}
        footer={
          <>
            <Button
              variant="secondary"
              onClick={() => {
                setIsOpen(false)
              }}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                setIsOpen(false)
              }}>
              Rename
            </Button>
          </>
        }>
        <p className="font-mono">Rename the class Person?</p>
      </Dialog>
    </>
  )
}

export { FooterDialog }
