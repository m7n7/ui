import { Link } from "@asd14/ui"
import type { FC } from "react"

const Variants: FC = () => (
  <div className="flex flex-wrap items-center gap-2">
    <Link href="/box">text</Link>
    <Link variant="solid" href="/box">
      solid
    </Link>
    <Link variant="secondary" href="/box">
      secondary
    </Link>
    <Link variant="input" href="/box">
      input
    </Link>
    <Link variant="ghost" href="/box">
      ghost
    </Link>
  </div>
)

export { Variants }
