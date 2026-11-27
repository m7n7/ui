import type { FC } from "react"

const PlainElements: FC = () => (
  <div className="stack-1">
    <div>
      <label>
        <input type="radio" name="cardinality" defaultChecked={true} />
        One
      </label>
      <label>
        <input type="radio" name="cardinality" />
        Many
      </label>
      <label>
        <input type="radio" name="cardinality" disabled={true} />
        None
      </label>
    </div>
    <label>
      <input type="checkbox" />
      Abstract
    </label>
  </div>
)

export { PlainElements }
