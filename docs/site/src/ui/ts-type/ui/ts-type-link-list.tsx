import { Children, isValidElement } from "react"
import type { FC, ReactNode } from "react"

import { IsInLinkListContext } from "../utils/is-in-link-list.ts"

type TSTypeLinkListProps = {
  /** The TSTypeLinks to list, one per type, eg. the props a demo sets */
  children: ReactNode
  /**
   * The word above the list
   *
   * @default "Props"
   */
  label?: string
}

/**
 * A label, eg. "Props:", and a list of TSTypeLinks under it, one item per
 * type, eg. the props a demo sets on Sidebar and on its parts.
 *
 * @example
 * <TSTypeLinkList>
 *   <TSTypeLinks source={sidebarSource} name="SidebarProps" members={["aria-label"]} />
 *   <TSTypeLinks source={sidebarSource} name="SidebarPartProps" members={["children"]} />
 * </TSTypeLinkList>
 *
 * @see {@link TSTypeLinks} for the links of one type
 */
const TSTypeLinkList: FC<TSTypeLinkListProps> = ({
  children,
  label = "Props",
}) => (
  <IsInLinkListContext value={true}>
    <p>{label}:</p>
    <ul>
      {Children.toArray(children)
        .filter(child => isValidElement(child))
        .map(child => (
          <li key={child.key}>{child}</li>
        ))}
    </ul>
  </IsInLinkListContext>
)

export { TSTypeLinkList }
export type { TSTypeLinkListProps }
