import { Heading } from "@asd14/ui"
import { formatDocumentTitle } from "@self/utils/page-meta.ts"
import type { FC, ReactNode } from "react"

type PageHeaderProps = {
  /** The page's name: its heading and its browser tab */
  title: string
  /** The summary under the heading */
  children: ReactNode
}

/**
 * The header of a page: its title, as the heading and the browser tab's title,
 * then its summary.
 *
 * @example
 * <PageHeader title={META.title}>
 *   <InlineCode text={CALLOUT_SUMMARY} />
 * </PageHeader>
 */
const PageHeader: FC<PageHeaderProps> = ({ title, children }) => (
  <header className="grid gap-1">
    <title>{formatDocumentTitle(title)}</title>
    <Heading level={1} hasRule={true}>
      {title}
    </Heading>
    <p className="m-0 text-secondary">{children}</p>
  </header>
)

export { PageHeader }
export type { PageHeaderProps }
