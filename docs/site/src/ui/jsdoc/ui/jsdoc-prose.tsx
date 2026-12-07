import type { ProseBlock } from "@self/utils/jsdoc-parse.ts"
import type { FC } from "react"
import { toCodeSpans } from "../../../../../../src/utils/code-spans.tsx"

type JSDocProseProps = {
  /** The paragraphs and lists of a JSDoc, eg. from `findCommentDescription` */
  blocks: readonly ProseBlock[]
}

/**
 * The paragraphs and lists of a JSDoc: each paragraph as a `<p>`, each list as
 * a `<ul>`, with its code spans.
 *
 * @example
 * <JSDocProse blocks={findCommentDescription(member.comment)} />
 *
 * @see {@link JSDocDescription} for the prose of a declaration's JSDoc
 */
const JSDocProse: FC<JSDocProseProps> = ({ blocks }) =>
  blocks.map((block, index) =>
    // The blocks never reorder, so their index is their key
    block.type === "paragraph" ? (
      <p key={index}>{toCodeSpans(block.text)}</p>
    ) : (
      <ul key={index}>
        {block.items.map(item => (
          <li key={item}>{toCodeSpans(item)}</li>
        ))}
      </ul>
    )
  )

export { JSDocProse }
export type { JSDocProseProps }
