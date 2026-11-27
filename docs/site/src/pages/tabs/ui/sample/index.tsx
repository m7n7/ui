import { CodeBlock, GridBox } from "@asd14/ui"
import type { FC, ReactNode } from "react"

import css from "./index.module.css"

type SampleProps = {
  /**
   * The example's file, from a `?raw` import. The CodeBlock shows it without
   * the whitespace around it
   */
  code: string
  /** The live view */
  children: ReactNode
}

/**
 * A live view in a GridBox, with its "Grid" checkbox, then its code one row
 * under it. A Tabs sample sits in no tabs of its own.
 *
 * @example
 * <Sample code={lineCode}>
 *   <Line />
 * </Sample>
 */
const Sample: FC<SampleProps> = ({ code, children }) => (
  <div className={css["sample"]}>
    <GridBox className={css["view"]}>{children}</GridBox>
    <CodeBlock>{code.trim()}</CodeBlock>
  </div>
)

export { Sample }
