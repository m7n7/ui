import { findCommentSummary } from "./jsdoc-parse.ts"
import { PACKAGE } from "./package.ts"
import { findCommentLines } from "./ts-parse.ts"

/** The groups of the sidebar, in order. `A :: B` nests B under A */
const GROUP_LABELS = [
  "Overview",
  "How to",
  "Design system",
  "Features :: Keyboard",
  "Features :: Isometric",
  "Features :: Flow board",
  "Components :: Containers",
  "Components :: Forms",
  "Components :: Forms :: Inputs",
  "Components :: Content",
  "Components :: Charts",
  "Hooks",
] as const

/** The kinds of entity a page documents, each with its icon in the sidebar */
const PAGE_TYPES = ["feature", "component", "hook"] as const

type PageType = (typeof PAGE_TYPES)[number]

/** A group of the sidebar, eg. "Components :: Forms" */
type GroupLabel = (typeof GROUP_LABELS)[number]

type PageMeta = {
  /** The page's name: its heading, its browser tab and its entry in the sidebar */
  title: string
  /** The path of the page's URL, eg. `/box` */
  path: string
  /** The group of the sidebar that lists the page */
  group: GroupLabel
  /**
   * The kind of entity the page documents, shown as an icon before its title
   * in the sidebar. Leave it out for a guide, eg. Grid
   */
  type?: PageType
  /**
   * The text of the file of the entity the page documents, from a `?raw`
   * import. The summary of the entity's JSDoc describes the page. A page sets
   * `source` or `description`
   */
  source?: string
  /**
   * The summary of a page with no single source file, eg. Tokens: the text of
   * its PageHeader
   */
  description?: string
}

/**
 * Format the title of a page's browser tab.
 *
 * @example
 * formatDocumentTitle("Box")
 * // => "Box :: @mtnt/ui"
 */
const formatDocumentTitle = (title: string): string =>
  `${title} :: ${PACKAGE.name}`

/**
 * Format the description of a page: the summary of its source's JSDoc, or its
 * `description`. A page with neither has none.
 *
 * @example
 * formatPageDescription({ title: "Box", path: "/box", group: "Components :: Containers", source: boxSource })
 * // => "Box with a background, a title row and one cell of padding around its content."
 */
const formatPageDescription = ({
  title,
  source,
  description,
}: PageMeta): string =>
  source === undefined
    ? (description ?? "")
    : findCommentSummary(findCommentLines(source, title))

export { GROUP_LABELS, PAGE_TYPES, formatDocumentTitle, formatPageDescription }
export type { GroupLabel, PageMeta, PageType }
