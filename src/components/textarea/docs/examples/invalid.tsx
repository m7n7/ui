import { Textarea } from "@asd14/ui"
import type { FC } from "react"

const Invalid: FC = () => (
  <div className="max-width-sm">
    <Textarea
      aria-label="Comment"
      rows={2}
      defaultValue="TODO"
      isInvalid={true}
    />
  </div>
)

export { Invalid }
