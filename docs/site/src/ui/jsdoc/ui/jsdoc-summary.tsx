import { findCommentSummary } from "@self/utils/jsdoc-parse.ts"
import { findCommentLines } from "@self/utils/ts-parse.ts"
import type { FC } from "react"
import { toCodeSpans } from "../../../../../../src/utils/code-spans.tsx"

type JSDocSummaryProps = {
  /** The text of a source file, from a `?raw` import */
  source: string
  /** The name of the declaration whose JSDoc to read, eg. `useWheelGesture` */
  name: string
}

/**
 * The summary of a declaration's JSDoc: its text up to the first blank line
 * or tag, as inline text for a paragraph or a PageHeader. A word in backticks
 * shows as code.
 *
 * @example
 * import wheelSource from "../wheel-gesture.ts?raw"
 *
 * <PageHeader title="useWheelGesture">
 *   <JSDocSummary source={wheelSource} name="useWheelGesture" />
 * </PageHeader>
 *
 * @see {@link JSDocExample} for the `@example` of the same JSDoc
 */
const JSDocSummary: FC<JSDocSummaryProps> = ({ source, name }) =>
  toCodeSpans(findCommentSummary(findCommentLines(source, name)))

export { JSDocSummary }
export type { JSDocSummaryProps }
