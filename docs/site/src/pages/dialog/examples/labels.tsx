import { Button, Dialog } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const Labels: FC = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <Button
        variant="secondary"
        onClick={() => {
          setIsOpen(true)
        }}>
        Openen
      </Button>
      <Dialog
        title="Klasse verwijderen"
        isOpen={isOpen}
        onChange={setIsOpen}
        labels={{ close: "Sluiten" }}>
        <p>De klasse Persoon en haar 3 links verwijderen?</p>
      </Dialog>
    </>
  )
}

export { Labels }
