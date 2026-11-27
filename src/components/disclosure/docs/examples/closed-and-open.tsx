import { Disclosure } from "@asd14/ui"
import type { FC } from "react"

const ClosedAndOpen: FC = () => (
  <>
    <Disclosure title="Properties">
      <p>name, comment, subClassOf</p>
    </Disclosure>
    <Disclosure title="Superclasses" defaultIsOpen={true}>
      <p>Agent, then Thing.</p>
    </Disclosure>
  </>
)

export { ClosedAndOpen }
