import type { FC, ReactNode } from "react"

import css from "./index.module.css"

type TitleBlockProps = {
  /** The left cell, eg. the name and the tagline. It spans every row */
  title: ReactNode
  /** The rows on the right, each a `TitleBlockRow` */
  children: ReactNode
}

/**
 * Title block, as on a drawing: a title cell on the left, and rows of a label
 * and a value on the right, in lines on the grid of cells. The lines sit
 * where Cell Lines draws `│` and `─`, as in `Table`. On a narrow page the rows
 * stack under the title.
 *
 * @example
 * <TitleBlock title={<p>@asd14/ui</p>}>
 *   <TitleBlockRow label="Version">4.0.0</TitleBlockRow>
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
  /**
   * Whether a blank column separates the value from the lines on each side.
   * Pass `false` for a field whose fill reaches the lines, eg. a `Combobox`
   *
   * @default true
   */
  hasPadding?: boolean
  children: ReactNode
}

/**
 * Row of a `TitleBlock`: its label, then its value, each centered in the
 * rows of its cell.
 *
 * @example
 * <TitleBlockRow label="Version">4.0.0</TitleBlockRow>
 */
const TitleBlockRow: FC<TitleBlockRowProps> = ({
  label,
  hasPadding = true,
  children,
}) => (
  <div className={css["row"]}>
    <dt className={css["label"]}>{label}</dt>
    <dd className={hasPadding ? css["value"] : css["value-filled"]}>
      {children}
    </dd>
  </div>
)

export { TitleBlock, TitleBlockRow }
export type { TitleBlockProps, TitleBlockRowProps }
