import { Button, Drawer, Switch } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const Controlled: FC = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isSmooth, setIsSmooth] = useState(true)

  return (
    <>
      <Button
        variant="secondary"
        onClick={() => {
          setIsOpen(true)
        }}>
        Settings
      </Button>
      <Drawer title="Settings" isOpen={isOpen} onChange={setIsOpen}>
        <Switch isChecked={isSmooth} onChange={setIsSmooth}>
          Smooth zoom
        </Switch>
      </Drawer>
    </>
  )
}

export { Controlled }
