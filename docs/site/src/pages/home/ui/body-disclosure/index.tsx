import { Disclosure } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

/**
 * A Disclosure, closed at first, that holds its open state for the home page.
 *
 * @example
 * <BodyDisclosure />
 */
const BodyDisclosure: FC = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Disclosure
      title="What the body contains"
      isOpen={isOpen}
      onChange={setIsOpen}>
      <p>Any content. The body pads by one cell, as a Box does.</p>
    </Disclosure>
  )
}

export { BodyDisclosure }
