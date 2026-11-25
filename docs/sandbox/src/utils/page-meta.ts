import { PACKAGE } from "./package.ts"

/** The groups of the page picker, in order */
const GROUP_LABELS = [
  "Overview",
  "Design system",
  "Components :: Containers",
  "Components :: Forms",
  "Components :: Content",
] as const

/** A group of the page picker, eg. "Components :: Forms" */
type GroupLabel = (typeof GROUP_LABELS)[number]

type PageMeta = {
  /** The page's name: its heading, its browser tab and its entry in the page picker */
  title: string
  /** The path of the page's URL, eg. `/box` */
  path: string
  /** The group of the page picker that lists the page */
  group: GroupLabel
}

/**
 * Format the title of a page's browser tab.
 *
 * @example
 * formatDocumentTitle("Box")
 * // => "Box :: @asd14/ui"
 */
const formatDocumentTitle = (title: string): string =>
  `${title} :: ${PACKAGE.name}`

export { GROUP_LABELS, formatDocumentTitle }
export type { GroupLabel, PageMeta }
