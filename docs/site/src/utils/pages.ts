import { META as HOME_META } from "@self/pages/home/meta.ts"

import { KIT_PAGES } from "./kit-pages.ts"
import type { PageMeta } from "./page-meta.ts"

/** The site's own pages */
const SITE_PAGE_METAS = {
  home: HOME_META,
} satisfies Record<string, PageMeta>

/**
 * The metadata of every page, by its route id. The root alone knows every
 * page, so it passes them to the features that list pages, eg. the page picker.
 * The page picker lists the pages of a group in this order: the site's pages,
 * then the kit's pages by title
 */
const PAGE_METAS: typeof SITE_PAGE_METAS & Readonly<Record<string, PageMeta>> =
  {
    ...SITE_PAGE_METAS,
    ...Object.fromEntries(KIT_PAGES.map(({ id, meta }) => [id, meta])),
  }

/** The id of a page, eg. `"box"` */
type RouteId = keyof typeof PAGE_METAS

export { PAGE_METAS }
export type { RouteId }
