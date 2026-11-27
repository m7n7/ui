import type { FC } from "react"

const PlainDetails: FC = () => (
  <>
    <details>
      <summary>Properties</summary>
      <p>name, comment, subClassOf</p>
    </details>
    <details open={true}>
      <summary>Superclasses</summary>
      <p>Agent, then Thing.</p>
    </details>
  </>
)

export { PlainDetails }
