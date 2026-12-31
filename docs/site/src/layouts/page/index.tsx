import { SiteFrame } from "@self/layouts/ui/site-frame/index.tsx"
import { SiteHeader } from "@self/layouts/ui/site-header/index.tsx"
import type { FC } from "react"
import { Outlet } from "react-router"

/**
 * The layout of every page but the home page. The site header, with the
 * version, shows only on a screen too narrow for the side menu.
 */
const PageLayout: FC = () => (
  <SiteFrame header={<SiteHeader hasVersion={true} />}>
    <Outlet />
  </SiteFrame>
)

export { PageLayout }
