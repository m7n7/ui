import { PageSidebar } from "@self/features/navigation/index.ts"
import { GridOverlay } from "@self/features/settings/index.ts"
import layoutCss from "@self/layouts/index.module.css"
import { SiteHeader } from "@self/layouts/ui/site-header/index.tsx"
import type { FC } from "react"
import { Outlet } from "react-router"

/**
 * The layout of every page but the home page: the site header, with the
 * version, then the sidebar of pages and the page in an `<article>`, under the
 * grid of the settings.
 */
const PageLayout: FC = () => (
  <GridOverlay className={layoutCss["base"]}>
    <SiteHeader className={layoutCss["header"]} hasVersion={true} />
    <main className={layoutCss["main"]}>
      <PageSidebar className={layoutCss["sidebar"]} />
      <article className={layoutCss["content"]}>
        <Outlet />
      </article>
    </main>
  </GridOverlay>
)

export { PageLayout }
