import { Button, Disclosure } from "@mtnt/ui"
import { useState } from "react"
import type { FC } from "react"

const Toolbar: FC = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [names, setNames] = useState(["Ada Lovelace", "Grace Hopper"])

  return (
    <Disclosure
      title="Instances"
      isOpen={isOpen}
      onChange={setIsOpen}
      toolbar={
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            setNames([])
          }}>
          Clear
        </Button>
      }>
      {names.length === 0 ? "None" : names.join(", ")}
    </Disclosure>
  )
}

export { Toolbar }
