import { findCommentThrows } from "@self/utils/jsdoc-parse.ts"
import { findCommentLines } from "@self/utils/ts-parse.ts"
import type { FC } from "react"
import { toCodeSpans } from "../../../../../../src/utils/code-spans.tsx"

type JSDocThrowsProps = {
  /** The text of a source file, from a `?raw` import */
  source: string
  /** The name of the declaration whose JSDoc to read, eg. `useKeyboard` */
  name: string
}

/**
 * "Throws:" and a list of the `@throws` tags of a declaration's JSDoc: each
 * error's class, and when it throws. A JSDoc without one shows nothing.
 *
 * @example
 * import keyboardSource from "../keyboard.ts?raw"
 *
 * <JSDocThrows source={keyboardSource} name="useKeyboard" />
 *
 * @see {@link JSDocSeeAlso} for the related declarations
 */
const JSDocThrows: FC<JSDocThrowsProps> = ({ source, name }) => {
  const throws = findCommentThrows(findCommentLines(source, name))

  return throws.length === 0 ? undefined : (
    <>
      <p>Throws:</p>
      <ul>
        {throws.map(({ type, reason }) => (
          <li key={`${type} ${reason}`}>
            <code>{type}</code>: {toCodeSpans(reason)}
          </li>
        ))}
      </ul>
    </>
  )
}

export { JSDocThrows }
export type { JSDocThrowsProps }
