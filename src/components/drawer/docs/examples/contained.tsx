import { Button, Drawer, Switch } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

import css from "./contained.module.css"

const Contained: FC = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isSmooth, setIsSmooth] = useState(true)
  const [container, setContainer] = useState<HTMLDivElement | null>(null)

  return (
    <div
      ref={setContainer}
      className={`${css["area"]} flex justify-end bg-secondary p-1`}>
      <Button
        variant="secondary"
        onClick={() => {
          setIsOpen(true)
        }}>
        Settings
      </Button>
      <Drawer
        title="Settings"
        isOpen={isOpen}
        onChange={setIsOpen}
        container={container}
        side="left"
        isModal={false}>
        <Switch isChecked={isSmooth} onChange={setIsSmooth}>
          Smooth zoom
        </Switch>
      </Drawer>
    </div>
  )
}

export { Contained }
