import { Disclosure } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

/**
 * A Disclosure the page controls, and a line under it that says whether the
 * body shows.
 *
 * @example
 * <ControlledDisclosure />
 */
const ControlledDisclosure: FC = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <Disclosure title="Instances" isOpen={isOpen} onChange={setIsOpen}>
        Ada Lovelace
      </Disclosure>
      <p className="font-mono">
        {isOpen ? "The body shows" : "The body hides"}
      </p>
    </>
  )
}

export { ControlledDisclosure }
