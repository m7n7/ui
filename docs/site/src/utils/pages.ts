import { META as GRID_META } from "@self/pages/grid/meta.ts"
import { META as HOME_META } from "@self/pages/home/meta.ts"
import { META as ICONS_META } from "@self/pages/icons/meta.ts"
import { META as PROSE_META } from "@self/pages/prose/meta.ts"
import { META as RESPONSIVENESS_META } from "@self/pages/responsiveness/meta.ts"
import { META as THEMES_META } from "@self/pages/themes/meta.ts"
import { META as TOKENS_META } from "@self/pages/tokens/meta.ts"
import { META as TYPE_META } from "@self/pages/type/meta.ts"

import { COMPONENT_PAGES } from "./component-pages.ts"
import type { PageMeta } from "./page-meta.ts"

/** The site's own pages, and the component pages not yet moved to their component */
const SITE_PAGE_METAS = {
  home: HOME_META,
  grid: GRID_META,
  icons: ICONS_META,
  prose: PROSE_META,
  responsiveness: RESPONSIVENESS_META,
  themes: THEMES_META,
  tokens: TOKENS_META,
  type: TYPE_META,
} satisfies Record<string, PageMeta>

/**
 * The metadata of every page, by its route id. The root alone knows every
 * page, so it passes them to the features that list pages, eg. the page picker.
 * The page picker lists the pages of a group in this order: the site's pages,
 * then the component pages by title
 */
const PAGE_METAS: typeof SITE_PAGE_METAS & Readonly<Record<string, PageMeta>> =
  {
    ...SITE_PAGE_METAS,
    ...Object.fromEntries(COMPONENT_PAGES.map(({ id, meta }) => [id, meta])),
  }

/** The id of a page, eg. `"box"` */
type RouteId = keyof typeof PAGE_METAS

export { PAGE_METAS }
export type { RouteId }
