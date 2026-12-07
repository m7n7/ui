import { Disclosure } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const ClosedAndOpen: FC = () => {
  const [isPropertiesOpen, setIsPropertiesOpen] = useState(false)
  const [isSuperclassesOpen, setIsSuperclassesOpen] = useState(true)

  return (
    <>
      <Disclosure
        title="Properties"
        isOpen={isPropertiesOpen}
        onChange={setIsPropertiesOpen}>
        <p>name, comment, subClassOf</p>
      </Disclosure>
      <Disclosure
        title="Superclasses"
        isOpen={isSuperclassesOpen}
        onChange={setIsSuperclassesOpen}>
        <p>Agent, then Thing.</p>
      </Disclosure>
    </>
  )
}

export { ClosedAndOpen }
