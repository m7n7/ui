import { Textarea } from "@asd14/ui"
import type { FC } from "react"

const Disabled: FC = () => (
  <div className="max-width-sm">
    <Textarea
      aria-label="Comment"
      rows={2}
      defaultValue="The root of every class."
      disabled={true}
    />
  </div>
)

export { Disabled }
