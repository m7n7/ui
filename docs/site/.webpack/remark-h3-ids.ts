import { toSlug } from "../src/ui/mdx-components/utils/text.ts"

/** A node of the Markdown tree remark parses, with the fields the plugin reads */
type MarkdownNode = {
  type: string
  /** A heading's level, eg. 2 for `##` */
  depth?: number
  /** The text of a leaf, eg. `text` or `inlineCode` */
  value?: string
  children?: MarkdownNode[]
  /** The HTML attributes the node renders with, eg. `id` */
  data?: { hProperties?: Record<string, unknown> }
}

/** The text of a Markdown node, without its markup */
const toMarkdownText = (node: MarkdownNode): string =>
  node.value ?? (node.children ?? []).map(toMarkdownText).join("")

/**
 * The headings of a node, in reading order, at any depth, eg. inside a JSX
 * element
 */
const findHeadings = (node: MarkdownNode): MarkdownNode[] =>
  node.type === "heading" ? [node] : (node.children ?? []).flatMap(findHeadings)

/**
 * A remark plugin that gives each `###` an id after the `##` above it,
 * eg. `state-a-saved-session` for `### A saved session` under `## State`, also
 * inside a JSX element, eg. an `Example`. Two
 * `###` of one name under two `##` get two ids. A `###` above every `##` takes
 * its own slug alone.
 *
 * @example
 * // docs/site/webpack.config.js
 * mdxLoader.options.remarkPlugins.push(remarkH3Ids)
 */
const remarkH3Ids =
  () =>
  (tree: MarkdownNode): void => {
    findHeadings(tree).reduce((h2Slug, node) => {
      const slug = toSlug(toMarkdownText(node))
      if (node.depth === 2) return slug

      if (node.depth === 3) {
        // remark's API: a plugin changes the tree it gets
        node.data = {
          ...node.data,
          hProperties: {
            ...node.data?.hProperties,
            id: h2Slug === "" ? slug : `${h2Slug}-${slug}`,
          },
        }
      }

      return h2Slug
    }, "")
  }

export { remarkH3Ids }
export type { MarkdownNode }
