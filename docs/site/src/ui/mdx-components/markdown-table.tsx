import { Table } from "@asd14/ui"
import type { FC, ReactNode } from "react"

/**
 * Render a GFM pipe table as the kit's Table. MDX may pass no children, and
 * Table needs them.
 *
 * @example
 * | Name | Query |
 * | :--- | :---- |
 * | `--asd14-md-up` | `(width >= 768px)` |
 */
const MarkdownTable: FC<{ children?: ReactNode }> = ({ children }) => (
  <Table>{children}</Table>
)

export { MarkdownTable }
