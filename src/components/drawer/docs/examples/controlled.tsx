import { Button, Drawer, Switch } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const Controlled: FC = () => {
  const [isOpen, setIsOpen] = useState(false)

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
        <Switch defaultIsChecked={true}>Smooth zoom</Switch>
      </Drawer>
    </>
  )
}

export { Controlled }
