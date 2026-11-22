import { PACKAGE } from "./package.ts"

type PageMeta = {
  /** The page's name: its heading, its browser tab and its entry in the page picker */
  title: string
}

/**
 * Format the title of a page's browser tab.
 *
 * @example
 * formatDocumentTitle("Box")
 * // => "Box · @asd14/ui"
 */
const formatDocumentTitle = (title: string): string =>
  `${title} · ${PACKAGE.name}`

export { formatDocumentTitle }
export type { PageMeta }
