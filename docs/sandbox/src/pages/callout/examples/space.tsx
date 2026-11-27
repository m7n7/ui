import { Callout } from "@asd14/ui"
import type { FC } from "react"

const Space: FC = () => (
  <>
    <p>The import reads one row per line.</p>
    <Callout variant="warning">The import replaces every row.</Callout>
    <p>Export the table first, to keep a copy.</p>
    <div className="stack-1">
      <Callout variant="note">One row apart, in a stack.</Callout>
      <Callout variant="tip">The stack sets the space.</Callout>
    </div>
  </>
)

export { Space }
