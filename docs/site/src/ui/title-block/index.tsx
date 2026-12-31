import { cn } from "@mtnt/ui"
import type { FC, ReactNode } from "react"

import css from "./index.module.css"

type TitleBlockProps = {
  /** The top cell, eg. the name and the description */
  title: ReactNode
  /** The rows under the title, each a `TitleBlockRow` */
  children: ReactNode
}

/**
 * Title block, as on a drawing: a title cell, then rows of a label and a value
 * under it, in lines on the grid of cells. The lines sit where Cell Lines draws
 * `│` and `─`, as in `Table`.
 *
 * @example
 * <TitleBlock title={<p>@mtnt/ui</p>}>
 *   <TitleBlockRow label="Version">1.0.0</TitleBlockRow>
 *   <TitleBlockRow label="License">Apache-2.0</TitleBlockRow>
 * </TitleBlock>
 */
const TitleBlock: FC<TitleBlockProps> = ({ title, children }) => (
  <div className={css["base"]}>
    <div className={css["frame"]}>
      <div className={css["title"]}>{title}</div>
      <dl className={css["rows"]}>{children}</dl>
    </div>
  </div>
)

type TitleBlockRowProps = {
  /** Name of the row, eg. "Version" */
  label: string
  children: ReactNode
  /** Classes on the row, eg. to hide it on a wide page */
  className?: string
}

/**
 * Row of a `TitleBlock`: its label, then its value, each centered in the
 * rows of its cell.
 *
 * @example
 * <TitleBlockRow label="Version">1.0.0</TitleBlockRow>
 */
const TitleBlockRow: FC<TitleBlockRowProps> = ({
  label,
  children,
  className,
}) => (
  <div className={cn(css["row"], className)}>
    <dt className={css["label"]}>{label}</dt>
    <dd className={css["value"]}>{children}</dd>
  </div>
)

export { TitleBlock, TitleBlockRow }
export type { TitleBlockProps, TitleBlockRowProps }
