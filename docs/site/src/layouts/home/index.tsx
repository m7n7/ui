import { SiteFrame } from "@self/layouts/ui/site-frame/index.tsx"
import { SiteHeader } from "@self/layouts/ui/site-header/index.tsx"
import type { FC } from "react"
import { Outlet } from "react-router"

/**
 * The layout of the home page: the site header, with how to install the kit,
 * its peers and its revision, above the page.
 */
const HomeLayout: FC = () => (
  <SiteFrame
    header={<SiteHeader hasInstall={true} hasPeers={true} hasRevision={true} />}
    isHeaderPinned={true}>
    <Outlet />
  </SiteFrame>
)

export { HomeLayout }
