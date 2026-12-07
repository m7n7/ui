/* eslint-disable react/forbid-dom-props --
   The width of the terms comes from a prop, known only at render */

import type { FC, ReactNode } from "react"

import css from "./description-list.module.css"
import { cn } from "../../utils/cn.js"
import type { CssVariableStyle } from "../../utils/css-variable-style.js"

type DescriptionListItem = {
  /** What the item names, eg. a key or a field */
  term: ReactNode
  /** What it says of the term. A list gives one row each */
  details: ReactNode | readonly ReactNode[]
}

type DescriptionListLayout = "inline" | "stacked" | "indented"

type DescriptionListClassNames = {
  /** Each item: its term and its details */
  item?: string
}

type DescriptionListProps = {
  /** The items, each a term and its details, in order */
  items: readonly DescriptionListItem[]
  /**
   * Where the details sit: `inline` beside the term, in a column of its own,
   * `stacked` under the term, which takes its own row in bold, or `indented`
   * under the term and 4 columns in, with no row between the items, as a man
   * page lists its options
   *
   * @default "inline"
   */
  layout?: DescriptionListLayout
  /**
   * The width of the terms' column, in columns, with `inline`
   *
   * @default 14
   */
  termColumns?: number
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
  /** A class for each inner part, eg. `item` to space the items */
  classNames?: DescriptionListClassNames
}

/**
 * A list of terms, each with its details, eg. the keys of an app and what each
 * does. With `inline`, the terms take a column of their own, so the details
 * line up.
 *
 * @example
 * <DescriptionList
 *   items={[
 *     { term: <kbd>e</kbd>, details: "Edit mode" },
 *     { term: <kbd>Esc</kbd>, details: "Normal mode" },
 *   ]}
 * />
 *
 * @see {@link Table} for rows of several columns
 */
const DescriptionList: FC<DescriptionListProps> = ({
  items,
  layout = "inline",
  termColumns = 14,
  className,
  classNames,
}) => {
  const style: CssVariableStyle = {
    "--asd14-description-list-term-columns": termColumns,
  }

  return (
    <dl
      className={cn(css["base"], css[`layout-${layout}`], className)}
      style={style}>
      {items.map((item, index) => (
        <div key={index} className={cn(css["item"], classNames?.item)}>
          <dt className={css["term"]}>{item.term}</dt>
          {(Array.isArray(item.details) ? item.details : [item.details]).map(
            (detail: ReactNode, detailIndex) => (
              <dd key={detailIndex} className={css["detail"]}>
                {detail}
              </dd>
            )
          )}
        </div>
      ))}
    </dl>
  )
}

DescriptionList.displayName = "ASD14DescriptionList"

export { DescriptionList }
export type {
  DescriptionListClassNames,
  DescriptionListItem,
  DescriptionListLayout,
  DescriptionListProps,
}
