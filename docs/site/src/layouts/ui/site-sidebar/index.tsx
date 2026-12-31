import {
  cn,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from "@mtnt/ui"
import { PageTree } from "@self/features/navigation/index.ts"
import { ViewControls } from "@self/features/settings/index.ts"
import { SiteTitle } from "@self/ui/site-title/index.tsx"
import { SiteVersion } from "@self/ui/site-version/index.tsx"
import type { FC } from "react"

import css from "./index.module.css"

type SiteSidebarProps = {
  /** The layout's placement of the sidebar, eg. whether it shows */
  className?: string
}

/**
 * The side menu of every page: the kit's name, linked home, the tree of pages,
 * then the version and the view controls. The tree scrolls between the two.
 *
 * @example
 * <SiteSidebar className={css["sidebar"]} />
 */
const SiteSidebar: FC<SiteSidebarProps> = ({ className }) => (
  <Sidebar className={cn(css["base"], className)} aria-label="Pages">
    <SidebarHeader>
      <SiteTitle />
    </SidebarHeader>
    <SidebarContent>
      <PageTree />
    </SidebarContent>
    <SidebarFooter className={css["footer"]}>
      <div>
        <SiteVersion />
      </div>
      <ViewControls />
    </SidebarFooter>
  </Sidebar>
)

export { SiteSidebar }
export type { SiteSidebarProps }
