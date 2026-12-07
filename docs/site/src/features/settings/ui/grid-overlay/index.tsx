import { cn } from "@asd14/ui"
import type { FC, ReactNode } from "react"

import css from "./index.module.css"
import { useSettings } from "../../hook.ts"

type GridOverlayProps = {
  /** Layout of the box, eg. a grid of its children */
  className?: string
  children: ReactNode
}

/**
 * Box that draws the grid of the settings over its children while the Grid
 * checkbox is on. The grid starts at the top-left corner of the box, so its
 * lines fall on the cells of the text inside it.
 *
 * @example
 * <main>
 *   <GridOverlay>
 *     <Outlet />
 *   </GridOverlay>
 * </main>
 */
const GridOverlay: FC<GridOverlayProps> = ({ className, children }) => {
  const [{ isGridShown, gridStyle }] = useSettings()

  return (
    <div
      className={cn(
        css["base"],
        isGridShown && css[`grid-${gridStyle}`],
        className
      )}>
      {children}
    </div>
  )
}

export { GridOverlay }
export type { GridOverlayProps }
