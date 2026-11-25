import { MarkdownBlockquote } from "./markdown-blockquote.tsx"
import { MarkdownCodeBlock } from "./markdown-code-block.tsx"
import { MarkdownH2, MarkdownH3 } from "./markdown-heading.tsx"
import { MarkdownLink } from "./markdown-link.tsx"
import { MarkdownTable } from "./markdown-table.tsx"

/**
 * The kit component for each tag MDX renders, for the `components` of an MDX
 * page:
 *
 * - `##`: a Heading, with an `id` from its text. `###`: a Heading
 * - A fenced block: a CodeBlock, with the `title` of its meta
 * - A GFM table: a Table
 * - A GitHub alert, eg. `> [!TIP]`: a Callout
 * - A link to a path, eg. `[Grid](/grid)`: the router's Link
 *
 * @example
 * <ResponsivenessPage components={MDX_COMPONENTS} />
 */
const MDX_COMPONENTS = {
  h2: MarkdownH2,
  h3: MarkdownH3,
  pre: MarkdownCodeBlock,
  table: MarkdownTable,
  blockquote: MarkdownBlockquote,
  a: MarkdownLink,
}

export { MDX_COMPONENTS }
