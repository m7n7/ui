import { Heading } from "@asd14/ui"
import type { FC, ReactNode } from "react"

import { toSlug, toText } from "./utils/text.ts"

type MarkdownHeadingProps = {
  children?: ReactNode
}

/**
 * Render a Markdown `##` as the kit's Heading, with an `id` from its text, so
 * a link to `#the-basics` scrolls to `## The basics`.
 *
 * @example
 * ## The basics
 */
const MarkdownH2: FC<MarkdownHeadingProps> = ({ children }) => (
  <Heading level={2} id={toSlug(toText(children))}>
    {children}
  </Heading>
)

/**
 * Render a Markdown `###` as the kit's Heading. It takes no `id`: a page links
 * its sections, the `##`, and a `###` may repeat a name, eg. `### Roles` under
 * `## Roles`.
 *
 * @example
 * ### Gaps
 */
const MarkdownH3: FC<MarkdownHeadingProps> = ({ children }) => (
  <Heading level={3}>{children}</Heading>
)

export { MarkdownH2, MarkdownH3 }
