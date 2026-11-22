import { PageHeader } from "@self/ui/page-header/index.tsx"
import { ROUTES } from "@self/utils/routes.ts"
import type { FC } from "react"
import { Link, useLocation } from "react-router"

import { META } from "./meta.ts"

/**
 * The page of a path that has none: the path, and a link home. The router
 * renders it for every unknown path, so a stale link shows up instead of
 * landing on the home page.
 */
const NotFoundPage: FC = () => {
  const { pathname } = useLocation()

  return (
    <PageHeader title={META.title}>
      No page at <code>{pathname}</code>. Pick one above, or go to the{" "}
      <Link to={ROUTES.home}>home page</Link>.
    </PageHeader>
  )
}

export { NotFoundPage }
