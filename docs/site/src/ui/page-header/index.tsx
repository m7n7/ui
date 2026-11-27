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
 * then its summary. It renders no wrapper, so the heading and the summary take
 * their space in the page's flow.
 *
 * @example
 * <PageHeader title={META.title}>
 *   <InlineCode text={CALLOUT_SUMMARY} />
 * </PageHeader>
 */
const PageHeader: FC<PageHeaderProps> = ({ title, children }) => (
  <>
    <title>{formatDocumentTitle(title)}</title>
    <Heading level={1} hasRule={true}>
      {title}
    </Heading>
    <p className="text-secondary">{children}</p>
  </>
)

export { PageHeader }
export type { PageHeaderProps }
