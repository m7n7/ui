import { InlineCode } from "@self/ui/inline-code/index.tsx"
import { PageHeader } from "@self/ui/page-header/index.tsx"
import { findCommentSummary } from "@self/utils/source.ts"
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
 * The header of a component's page: its title and the summary of its JSDoc.
 * The page lists the tokens last, with `ComponentTokens`.
 *
 * @example
 * import calloutSource from "../../../../../src/components/callout/callout.tsx?raw"
 *
 * <ComponentHeader title={META.title} source={calloutSource} />
 */
const ComponentHeader: FC<ComponentHeaderProps> = ({ title, source }) => (
  <PageHeader title={title}>
    <InlineCode text={findCommentSummary(source, title)} />
  </PageHeader>
)

export { ComponentHeader }
export type { ComponentHeaderProps }
