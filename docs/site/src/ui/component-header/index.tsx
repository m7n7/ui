import { JSDocSeeAlso, JSDocSummary } from "@self/ui/jsdoc/index.ts"
import { PageHeader } from "@self/ui/page-header/index.tsx"
import type { FC } from "react"

type ComponentHeaderProps = {
  /**
   * The component's name, eg. `Callout`: the page's title, and the name of the
   * JSDoc the summary comes from
   */
  title: string
  /** The text of the component's source, from a `?raw` import */
  source: string
}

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
const ComponentHeader: FC<ComponentHeaderProps> = ({ title, source }) => (
  <>
    <PageHeader title={title}>
      <JSDocSummary source={source} name={title} />
    </PageHeader>
    <JSDocSeeAlso source={source} name={title} />
  </>
)

export { ComponentHeader }
export type { ComponentHeaderProps }
