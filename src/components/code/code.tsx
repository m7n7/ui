import type { FC } from "react"

import { parseCode, toTokenSpans } from "../../utils/syntax.js"
import type { CodeLanguage } from "../../utils/syntax.js"

type CodeProps = {
  /** The code, shown as written, on the line of the text around it */
  children: string
  /**
   * Language of the code, for its colors
   *
   * @default "ts"
   */
  language?: CodeLanguage
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
}

/**
 * Inline code with its colors, in the line of the text around it, eg. a type
 * in a sentence. Each token takes the syntax role CodeBlock gives it, eg.
 * `--asd14-syntax-keyword`.
 *
 * @example
 * <p>
 *   It calls <Code>{"(event: WheelEvent) => boolean"}</Code> on each event
 * </p>
 *
 * @see {@link CodeBlock} for a block of code, with its language and a copy
 *   button
 */
const Code: FC<CodeProps> = ({ children, language = "ts", className }) => (
  <code className={className}>
    {parseCode(children, language).flatMap((line, index) =>
      index === 0
        ? toTokenSpans(line.tokens)
        : ["\n", ...toTokenSpans(line.tokens)]
    )}
  </code>
)

Code.displayName = "ASD14Code"

export { Code }
export type { CodeProps }
