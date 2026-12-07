import { Link } from "@asd14/ui"
import { findCommentSees } from "@self/utils/jsdoc-parse.ts"
import { PAGE_METAS } from "@self/utils/pages.ts"
import { findCommentLines } from "@self/utils/ts-parse.ts"
import type { FC } from "react"
import { Link as RouterLink } from "react-router"
import { toCodeSpans } from "../../../../../../src/utils/code-spans.tsx"

type JSDocSeeAlsoProps = {
  /** The text of a source file, from a `?raw` import */
  source: string
  /** The name of the declaration whose JSDoc to read, eg. `useWheelGesture` */
  name: string
}

// The path of each page, by its title, eg. `Link` => `/link`
const PATHS = new Map(
  Object.values(PAGE_METAS).map(({ title, path }) => [title, path])
)

/**
 * "See also:" and a list of the `@see` tags of a declaration's JSDoc: each
 * related name, a link to its page when it has one, and why the reader would
 * pick it. A JSDoc without one shows nothing.
 *
 * @example
 * import wheelSource from "../wheel-gesture.ts?raw"
 *
 * <JSDocSeeAlso source={wheelSource} name="useWheelGesture" />
 */
const JSDocSeeAlso: FC<JSDocSeeAlsoProps> = ({ source, name }) => {
  const sees = findCommentSees(findCommentLines(source, name))

  return sees.length === 0 ? undefined : (
    <>
      <p>See also:</p>
      <ul>
        {sees.map(see => {
          const path = PATHS.get(see.name)

          return (
            <li key={see.name}>
              {path === undefined ? (
                see.name
              ) : (
                <Link render={<RouterLink to={path} />}>{see.name}</Link>
              )}
              , {toCodeSpans(see.reason)}
            </li>
          )
        })}
      </ul>
    </>
  )
}

export { JSDocSeeAlso }
export type { JSDocSeeAlsoProps }
