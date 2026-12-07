import type { FC } from "react"

const PlainInput: FC = () => (
  <div className="stack-1 max-width-sm">
    <label>
      Empty
      <input placeholder="Person" />
    </label>
    <label>
      Disabled
      <input defaultValue="Thing" disabled={true} />
    </label>
  </div>
)

export { PlainInput }
