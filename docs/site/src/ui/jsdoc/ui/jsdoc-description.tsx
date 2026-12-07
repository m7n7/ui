import { findCommentDescription } from "@self/utils/jsdoc-parse.ts"
import { findCommentLines } from "@self/utils/ts-parse.ts"
import type { FC } from "react"
import { JSDocProse } from "./jsdoc-prose.tsx"

type JSDocDescriptionProps = {
  /** The text of a source file, from a `?raw` import */
  source: string
  /** The name of the declaration whose JSDoc to read, eg. `useControlledState` */
  name: string
}

/**
 * The description of a declaration's JSDoc, after its summary: each paragraph
 * and each list, up to the first tag. A JSDoc with only a summary shows
 * nothing.
 *
 * @example
 * import controlledStateSource from "../controlled-state.ts?raw"
 *
 * <JSDocDescription source={controlledStateSource} name="useControlledState" />
 *
 * @see {@link JSDocSummary} for the first paragraph
 * @see {@link JSDocProse} for how it shows the paragraphs and lists
 */
const JSDocDescription: FC<JSDocDescriptionProps> = ({ source, name }) => (
  <JSDocProse blocks={findCommentDescription(findCommentLines(source, name))} />
)

export { JSDocDescription }
export type { JSDocDescriptionProps }
