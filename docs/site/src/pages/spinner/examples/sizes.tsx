import { Spinner } from "@asd14/ui"
import type { FC } from "react"

const Sizes: FC = () => (
  <div className="flex items-start gap-2">
    <Spinner />
    <Spinner size="lg" />
    <Spinner variant="bouncing-bar" size="lg" />
  </div>
)

export { Sizes }
