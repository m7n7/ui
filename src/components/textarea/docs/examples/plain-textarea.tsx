import type { FC } from "react"

const PlainTextarea: FC = () => (
  <div className="max-width-sm">
    <label>
      Comment
      <textarea rows={3} placeholder="What the class contains" />
    </label>
  </div>
)

export { PlainTextarea }
