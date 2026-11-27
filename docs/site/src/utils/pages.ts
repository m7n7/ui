import { META as BOX_META } from "@self/pages/box/meta.ts"
import { META as CALLOUT_META } from "@self/pages/callout/meta.ts"
import { META as CHECKBOX_META } from "@self/pages/checkbox/meta.ts"
import { META as CODE_BLOCK_META } from "@self/pages/code-block/meta.ts"
import { META as COMBOBOX_META } from "@self/pages/combobox/meta.ts"
import { META as DIALOG_META } from "@self/pages/dialog/meta.ts"
import { META as DISCLOSURE_META } from "@self/pages/disclosure/meta.ts"
import { META as FIELD_META } from "@self/pages/field/meta.ts"
import { META as GRID_META } from "@self/pages/grid/meta.ts"
import { META as GRID_BLOCK_META } from "@self/pages/grid-box/meta.ts"
import { META as HEADING_META } from "@self/pages/heading/meta.ts"
import { META as HOME_META } from "@self/pages/home/meta.ts"
import { META as ICONS_META } from "@self/pages/icons/meta.ts"
import { META as INPUT_META } from "@self/pages/input/meta.ts"
import { META as ISO_STACK_META } from "@self/pages/iso-stack/meta.ts"
import { META as LABEL_META } from "@self/pages/label/meta.ts"
import { META as LINK_META } from "@self/pages/link/meta.ts"
import { META as PASSWORD_INPUT_META } from "@self/pages/password-input/meta.ts"
import { META as POPOVER_META } from "@self/pages/popover/meta.ts"
import { META as POWERLINE_META } from "@self/pages/powerline/meta.ts"
import { META as PROSE_META } from "@self/pages/prose/meta.ts"
import { META as RADIO_META } from "@self/pages/radio/meta.ts"
import { META as READ_MORE_META } from "@self/pages/read-more/meta.ts"
import { META as RESPONSIVENESS_META } from "@self/pages/responsiveness/meta.ts"
import { META as SEGMENTED_CONTROL_META } from "@self/pages/segmented-control/meta.ts"
import { META as SIDEBAR_META } from "@self/pages/sidebar/meta.ts"
import { META as SPINNER_META } from "@self/pages/spinner/meta.ts"
import { META as TABLE_META } from "@self/pages/table/meta.ts"
import { META as TABS_META } from "@self/pages/tabs/meta.ts"
import { META as TAG_META } from "@self/pages/tag/meta.ts"
import { META as TEXTAREA_META } from "@self/pages/textarea/meta.ts"
import { META as THEMES_META } from "@self/pages/themes/meta.ts"
import { META as TOKENS_META } from "@self/pages/tokens/meta.ts"
import { META as TREE_META } from "@self/pages/tree/meta.ts"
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
  box: BOX_META,
  dialog: DIALOG_META,
  disclosure: DISCLOSURE_META,
  tabs: TABS_META,
  gridBox: GRID_BLOCK_META,
  sidebar: SIDEBAR_META,
  checkbox: CHECKBOX_META,
  combobox: COMBOBOX_META,
  field: FIELD_META,
  input: INPUT_META,
  label: LABEL_META,
  passwordInput: PASSWORD_INPUT_META,
  link: LINK_META,
  popover: POPOVER_META,
  radio: RADIO_META,
  readMore: READ_MORE_META,
  textarea: TEXTAREA_META,
  segmentedControl: SEGMENTED_CONTROL_META,
  callout: CALLOUT_META,
  codeBlock: CODE_BLOCK_META,
  heading: HEADING_META,
  isoStack: ISO_STACK_META,
  powerline: POWERLINE_META,
  spinner: SPINNER_META,
  table: TABLE_META,
  tag: TAG_META,
  tree: TREE_META,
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
