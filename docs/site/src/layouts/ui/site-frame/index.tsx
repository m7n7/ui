import { cn } from "@mtnt/ui"
import { GridOverlay } from "@self/features/settings/index.ts"
import { SiteSidebar } from "@self/layouts/ui/site-sidebar/index.tsx"
import type { FC, ReactNode } from "react"

import css from "./index.module.css"

type SiteFrameProps = {
  /** The title block, above the page */
  header: ReactNode
  /**
   * Whether the header stays while the sidebar shows, eg. on the home page
   *
   * @default false
   */
  isHeaderPinned?: boolean
  /** The page */
  children: ReactNode
}

/**
 * The frame of every page, under the grid of the settings: the side menu at the
 * left edge, and the page in the width that remains. A narrow screen shows the
 * header in place of the menu.
 *
 * The text of a page takes 80 columns at most. An `Example` with `isWide` takes
 * all of the width. Both start at the same left edge.
 *
 * @example
 * <SiteFrame header={<SiteHeader hasVersion={true} />}>
 *   <Outlet />
 * </SiteFrame>
 */
const SiteFrame: FC<SiteFrameProps> = ({
  header,
  isHeaderPinned = false,
  children,
}) => (
  <GridOverlay className={css["base"]}>
    <div className={css["columns"]}>
      <div className={css["menu"]}>
        <SiteSidebar />
      </div>
      <div className={css["page"]}>
        <div className={cn(css["header"], isHeaderPinned && css["is-pinned"])}>
          {header}
        </div>
        <main className={css["content"]}>{children}</main>
      </div>
    </div>
  </GridOverlay>
)

export { SiteFrame }
export type { SiteFrameProps }
