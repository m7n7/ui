import { Button, Drawer, Field, Textarea } from "@mtnt/ui"
import { useState } from "react"
import type { FC } from "react"

const Wide: FC = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <Button
        onClick={() => {
          setIsOpen(true)
        }}>
        Edit the code
      </Button>
      <Drawer title="Code" columns={60} isOpen={isOpen} onChange={setIsOpen}>
        <Field label="Function">
          <Textarea rows={8} defaultValue="return quotes.slice(-5)" />
        </Field>
      </Drawer>
    </>
  )
}

export { Wide }
