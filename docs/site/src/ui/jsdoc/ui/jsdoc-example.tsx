import { CodeBlock } from "@asd14/ui"
import { findCodeFence } from "@self/utils/code-fence.ts"
import { isCodeLanguage } from "@self/utils/code-language.ts"
import { findCommentExamples } from "@self/utils/jsdoc-parse.ts"
import { findCommentLines } from "@self/utils/ts-parse.ts"
import type { FC } from "react"

type JSDocExampleProps = {
  /** The text of a source file, from a `?raw` import */
  source: string
  /** The name of the declaration whose JSDoc to read, eg. `useWheelGesture` */
  name: string
}

/**
 * The `@example` tags of a declaration's JSDoc, each in a CodeBlock. A JSDoc
 * without one shows nothing. An example in a Markdown fence shows the code
 * inside it, in the fence's language when the CodeBlock colors it.
 *
 * @example
 * import wheelSource from "../wheel-gesture.ts?raw"
 *
 * <JSDocExample source={wheelSource} name="useWheelGesture" />
 *
 * @see {@link JSDocSummary} for the summary of the same JSDoc
 */
const JSDocExample: FC<JSDocExampleProps> = ({ source, name }) =>
  findCommentExamples(findCommentLines(source, name)).map(example => {
    const fence = findCodeFence(example)
    const language = fence?.language ?? ""

    return (
      <CodeBlock
        key={example}
        hasTitleRow={false}
        language={isCodeLanguage(language) ? language : undefined}>
        {fence?.code ?? example}
      </CodeBlock>
    )
  })

export { JSDocExample }
export type { JSDocExampleProps }
