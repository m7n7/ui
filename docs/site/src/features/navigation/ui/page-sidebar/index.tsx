import {
  CodeIcon,
  FileDirectoryIcon,
  PlugIcon,
  Sidebar,
  SidebarContent,
  Tree,
} from "@asd14/ui"
import type { TreeItem } from "@asd14/ui"
import type { PageType } from "@self/utils/page-meta.ts"
import { useMemo } from "react"
import type { FC } from "react"
import { NavLink } from "react-router"

import css from "./index.module.css"
import { useNavigation } from "../../hook.ts"
import { toPageTree } from "../../utils/pages.ts"
import type { PageTreeNode } from "../../utils/pages.ts"

/** The icon of each kind of page, before its title */
const TYPE_ICONS: Record<PageType, FC<{ "aria-label"?: string }>> = {
  feature: FileDirectoryIcon,
  component: CodeIcon,
  hook: PlugIcon,
}

/** A group's name in the tertiary color, or a link to a page, with its type's icon */
const toTreeItem = ({
  label,
  path,
  type,
  children,
}: PageTreeNode): TreeItem => {
  const TypeIcon = type === undefined ? undefined : TYPE_ICONS[type]

  return {
    label:
      path === undefined ? (
        <span className={css["group"]}>{label}</span>
      ) : (
        <NavLink className={css["link"]} to={path} end={true}>
          {TypeIcon && <TypeIcon aria-label={type} />}
          {label}
        </NavLink>
      ),
    children: children.map(child => toTreeItem(child)),
  }
}

type PageSidebarProps = {
  /** The layout's placement of the sidebar, eg. whether it shows */
  className?: string
}

/**
 * Sidebar with a tree of every page, in its groups, with the current page
 * marked. A group `A :: B` nests B
 * under A.
 *
 * @example
 * <PageSidebar className={layoutCss["sidebar"]} />
 */
const PageSidebar: FC<PageSidebarProps> = ({ className }) => {
  const [{ pages }] = useNavigation()
  const items = useMemo(
    () => toPageTree(pages).map(node => toTreeItem(node)),
    [pages]
  )

  return (
    <Sidebar className={className} aria-label="Pages">
      <SidebarContent>
        <Tree className={css["tree"]} items={items} />
      </SidebarContent>
    </Sidebar>
  )
}

export { PageSidebar }
export type { PageSidebarProps }
