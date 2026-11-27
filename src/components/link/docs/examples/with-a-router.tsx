import { Link } from "@asd14/ui"
import type { FC } from "react"
import { Link as RouterLink } from "react-router"

const WithARouter: FC = () => (
  <Link variant="secondary" render={<RouterLink to="/box" />}>
    Go to Box
  </Link>
)

export { WithARouter }
