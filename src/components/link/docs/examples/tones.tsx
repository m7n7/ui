import { Link } from "@asd14/ui"
import type { FC } from "react"

const Tones: FC = () => (
  <div className="flex flex-wrap items-center gap-2">
    <Link tone="accent" href="/box">
      accent
    </Link>
    <Link tone="success" href="/box">
      success
    </Link>
    <Link tone="warning" href="/box">
      warning
    </Link>
    <Link tone="error" href="/box">
      error
    </Link>
    <Link tone="info" href="/box">
      info
    </Link>
    <Link tone="important" href="/box">
      important
    </Link>
  </div>
)

export { Tones }
