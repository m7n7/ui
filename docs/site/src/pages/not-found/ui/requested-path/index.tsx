import type { FC } from "react"
import { useLocation } from "react-router"

/**
 * The path the router could not match, as inline code.
 *
 * @example
 * No page at <RequestedPath />.
 */
const RequestedPath: FC = () => {
  const { pathname } = useLocation()

  return <code>{pathname}</code>
}

export { RequestedPath }
