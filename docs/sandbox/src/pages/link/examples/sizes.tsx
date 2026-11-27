import { Link } from "@asd14/ui"
import type { FC } from "react"

const Sizes: FC = () => (
  <div className="flex flex-col items-start gap-1">
    <div className="flex items-start gap-2">
      <Link variant="secondary" size="sm" href="/box">
        sm
      </Link>
      <Link variant="secondary" href="/box">
        default
      </Link>
      <Link variant="secondary" size="lg" href="/box">
        lg
      </Link>
    </div>
    <p>
      An{" "}
      <Link variant="ghost" size="inline" href="/box">
        inline
      </Link>{" "}
      link sits in a line of text.
    </p>
  </div>
)

export { Sizes }
