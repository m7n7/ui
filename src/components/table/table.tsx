import type { FC, ReactNode } from "react"

import css from "./table.module.css"
import { cn } from "../../utils/cn.js"

type TableProps = {
  /** The parts of a native table: `thead`, `tbody`, `tr`, `th` and `td` */
  children: ReactNode
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
}

/**
 * Table on the grid of cells. Each line of text sits on a row, and each line
 * between cells sits where Cell Lines draws `│` and `─`, so a table drawn with
 * `┌─┬─┐` meets it. A table wider than its box scrolls inside it. Keep the
 * cells' own padding: their lines take their pixels from it, so a padding
 * utility on a cell, eg. `px-1`, moves its lines off the other rows. An
 * alignment utility, eg. `text-right`, is fine.
 *
 * @example
 * <Table>
 *   <thead>
 *     <tr>
 *       <th>Token</th>
 *       <th>Size</th>
 *     </tr>
 *   </thead>
 *   <tbody>
 *     <tr>
 *       <td>column</td>
 *       <td>8px</td>
 *     </tr>
 *   </tbody>
 * </Table>
 */
const Table: FC<TableProps> = ({ children, className }) => (
  <div className={cn(css["base"], className)}>
    <table className={css["table"]}>{children}</table>
  </div>
)

Table.displayName = "ASD14Table"

export { Table }
export type { TableProps }
