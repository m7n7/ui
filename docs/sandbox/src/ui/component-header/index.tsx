import { Link } from "@asd14/ui"
import { InlineCode } from "@self/ui/inline-code/index.tsx"
import { PageHeader } from "@self/ui/page-header/index.tsx"
import { PAGE_METAS } from "@self/utils/pages.ts"
import { findCommentSees, findCommentSummary } from "@self/utils/source.ts"
import type { FC } from "react"
import { Link as RouterLink } from "react-router"

type ComponentHeaderProps = {
  /**
   * The component's name, eg. `Callout`: the page's title, and the name of the
   * JSDoc the summary comes from
   */
  title: string
  /** The text of the component's source, from a `?raw` import */
  source: string
}

// The path of each component's page, by its title, eg. `Link` => `/link`
const PATHS = new Map(
  Object.values(PAGE_METAS).map(({ title, path }) => [title, path])
)

/**
 * The header of a component's page: its title, the summary of its JSDoc, then
 * "See also:" and a list of its `@see` tags, each with the related component
 * and why the reader would pick it. The page lists the tokens last, with `ComponentTokens`.
 *
 * @example
 * import calloutSource from "../../../../../src/components/callout/callout.tsx?raw"
 *
 * <ComponentHeader title={META.title} source={calloutSource} />
 */
const ComponentHeader: FC<ComponentHeaderProps> = ({ title, source }) => {
  const sees = findCommentSees(source, title)

  return (
    <>
      <PageHeader title={title}>
        <InlineCode text={findCommentSummary(source, title)} />
      </PageHeader>
      {sees.length === 0 ? undefined : (
        <>
          <p>See also:</p>
          <ul>
            {sees.map(({ name, reason }) => {
              const path = PATHS.get(name)

              return (
                <li key={name}>
                  {path === undefined ? (
                    name
                  ) : (
                    <Link render={<RouterLink to={path} />}>{name}</Link>
                  )}
                  , <InlineCode text={reason} />
                </li>
              )
            })}
          </ul>
        </>
      )}
    </>
  )
}

export { ComponentHeader }
export type { ComponentHeaderProps }
