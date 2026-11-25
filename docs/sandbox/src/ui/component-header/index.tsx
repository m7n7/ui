import { ComponentTokens } from "@self/ui/component-tokens/index.tsx"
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
  /** The CSS text of each module of the component, from a `?raw` import */
  modules: readonly string[]
}

/**
 * The header of a component's page: its title, the summary of its JSDoc, then
 * the tokens it uses.
 *
 * @example
 * import calloutCss from "../../../../../src/components/callout/callout.module.css?raw"
 * import calloutSource from "../../../../../src/components/callout/callout.tsx?raw"
 *
 * <ComponentHeader
 *   title={META.title}
 *   source={calloutSource}
 *   modules={[calloutCss]}
 * />
 */
const ComponentHeader: FC<ComponentHeaderProps> = ({
  title,
  source,
  modules,
}) => (
  <>
    <PageHeader title={title}>
      <InlineCode text={findCommentSummary(source, title)} />
    </PageHeader>
    <ComponentTokens modules={modules} />
  </>
)

export { ComponentHeader }
export type { ComponentHeaderProps }
