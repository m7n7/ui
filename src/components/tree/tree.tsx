import type { FC, ReactNode } from "react"

import css from "./tree.module.css"
import { LINES } from "../../glyphs/lines.js"
import { cn } from "../../utils/cn.js"

type TreeItem = {
  /** Text of the item's row, after its lines */
  label: ReactNode
  /** The items one level below, each on its own row */
  children?: readonly TreeItem[]
}

type TreeProps = {
  /** The top items, without lines. Their children render under them, with lines */
  items: readonly TreeItem[]
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
}

// Each level takes 3 columns, so a child's `├` sits under its parent's first
// letter
const BRANCH = `${LINES.teeRight}${LINES.horizontal} `
const LAST_BRANCH = `${LINES.cornerBottomLeft}${LINES.horizontal} `
const GUIDE = `${LINES.vertical}  `
const LAST_GUIDE = "   "

type TreeBranchProps = {
  items: readonly TreeItem[]
  /** The guides of the levels above, eg. `│     ` */
  guides: string
}

/**
 * The items one level below their parent: each row starts with the guides of
 * the levels above, then `├─ `, or `└─ ` on the last item.
 */
const TreeBranch: FC<TreeBranchProps> = ({ items, guides }) => (
  <ul className={css["branch"]}>
    {items.map((item, index) => {
      const isLast = index === items.length - 1

      return (
        <li key={index}>
          <div className={css["row"]}>
            <span className={css["lines"]} aria-hidden="true">
              {guides}
              {isLast ? LAST_BRANCH : BRANCH}
            </span>
            {item.label}
          </div>
          {item.children && item.children.length !== 0 && (
            <TreeBranch
              items={item.children}
              guides={guides + (isLast ? LAST_GUIDE : GUIDE)}
            />
          )}
        </li>
      )
    })}
  </ul>
)

/**
 * Nested list drawn with Cell Lines' box glyphs, one item per row: `├─ ` and `└─ `
 * before each child, and `│  ` or 3 blank columns per level above it. The
 * glyphs fill the row, so the lines join. Screen readers read the nested
 * lists, not the lines.
 *
 * @example
 * <Tree
 *   items={[
 *     {
 *       label: "Agent",
 *       children: [{ label: "Person" }, { label: "Organization" }],
 *     },
 *   ]}
 * />
 */
const Tree: FC<TreeProps> = ({ items, className }) => (
  <ul className={cn(css["base"], className)}>
    {items.map((item, index) => (
      <li key={index}>
        <div className={css["row"]}>{item.label}</div>
        {item.children && item.children.length !== 0 && (
          <TreeBranch items={item.children} guides="" />
        )}
      </li>
    ))}
  </ul>
)

Tree.displayName = "ASD14Tree"

export { Tree }
export type { TreeProps, TreeItem }
