import { Textarea } from "@asd14/ui"
import type { FC } from "react"

const ReadOnly: FC = () => (
  <div className="max-width-sm">
    <Textarea
      aria-label="Comment"
      rows={2}
      defaultValue="The root of every class."
      readOnly={true}
    />
  </div>
)

export { ReadOnly }
