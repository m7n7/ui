import { PageSidebar } from "@self/features/navigation/index.ts"
import { GridOverlay } from "@self/features/settings/index.ts"
import layoutCss from "@self/layouts/index.module.css"
import { SiteHeader } from "@self/layouts/ui/site-header/index.tsx"
import type { FC } from "react"
import { Outlet } from "react-router"

/**
 * The layout of the home page: the site header, with how to install the kit,
 * its peers and its revision, then the sidebar of pages and the page, under
 * the grid of the settings.
 */
const HomeLayout: FC = () => (
  <GridOverlay className={layoutCss["base"]}>
    <SiteHeader
      className={layoutCss["header"]}
      hasInstall={true}
      hasPeers={true}
      hasRevision={true}
    />
    <main className={layoutCss["main"]}>
      <PageSidebar className={layoutCss["sidebar"]} />
      <div className={layoutCss["content"]}>
        <Outlet />
      </div>
    </main>
  </GridOverlay>
)

export { HomeLayout }
