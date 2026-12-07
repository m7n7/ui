import { Heading } from "@asd14/ui"
import type { FC, ReactNode } from "react"

import { toSlug, toText } from "./utils/text.ts"

type MarkdownHeadingProps = {
  children?: ReactNode
}

type MarkdownH3Props = MarkdownHeadingProps & {
  /** The anchor `remarkH3Ids` sets on a `###`, eg. `state-a-saved-session` */
  id?: string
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
 * Render a Markdown `###` as the kit's Heading, with the `id` `remarkH3Ids`
 * gives it: the `##` above it, then its own text, so a link to
 * `#state-a-saved-session` scrolls to `### A saved session` under `## State`.
 * A `###` may repeat a name, eg. `### Roles` under `## Roles`, and its id
 * stays unique.
 *
 * @example
 * ### Gaps
 */
const MarkdownH3: FC<MarkdownH3Props> = ({ children, id }) => (
  <Heading level={3} id={id}>
    {children}
  </Heading>
)

export { MarkdownH2, MarkdownH3 }
