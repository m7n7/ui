import { Spinner } from "@asd14/ui"
import type { FC } from "react"

const Variants: FC = () => (
  <div className="flex flex-col items-start stack-1">
    <p>
      <Spinner variant="box-bounce" /> box-bounce
    </p>
    <p>
      <Spinner variant="pipe" /> pipe
    </p>
    <p>
      <Spinner variant="grow-vertical" /> grow-vertical
    </p>
    <p>
      <Spinner variant="box-bounce-2" /> box-bounce-2
    </p>
  </div>
)

export { Variants }
