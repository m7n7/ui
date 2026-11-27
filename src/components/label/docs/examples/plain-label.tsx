import type { FC } from "react"

const PlainLabel: FC = () => (
  <div className="stack-1 max-width-sm">
    <label>
      Name
      <input placeholder="Person" />
    </label>
    <label>
      <input type="checkbox" defaultChecked={true} />
      Abstract
    </label>
  </div>
)

export { PlainLabel }
