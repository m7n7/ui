import type { ComponentType } from "react"

import { GROUP_LABELS, PAGE_TYPES } from "./page-meta.ts"
import type { GroupLabel, PageMeta, PageType } from "./page-meta.ts"

/**
 * An MDX page. `components` takes any component, eg. `Example` with its own
 * props: MDX passes each the props its tag writes
 */
type PageContent = ComponentType<{
  components?: Readonly<Record<string, ComponentType<never>>>
}>

type KitPage = {
  /** The page's path without its slash, eg. `"password-input"` */
  id: string
  meta: PageMeta
  Content: PageContent
}

/*
 * A page of the kit lives with the code it describes, in a `docs/` folder
 * under `src/`, eg. `src/components/button/docs/` or
 * `src/design-system/2_tokens/docs/`: `meta.ts` exports its META, and
 * `index.mdx` renders it. The docs site finds them by that place, so a new page
 * needs no line here or in the router
 */
const META_MODULES = import.meta.glob("../../../../src/**/docs/meta.ts", {
  eager: true,
})

const CONTENT_MODULES = import.meta.glob("../../../../src/**/docs/index.mdx", {
  eager: true,
})

const isGroupLabel = (value: unknown): value is GroupLabel =>
  GROUP_LABELS.some(label => label === value)

const isPageType = (value: unknown): value is PageType =>
  PAGE_TYPES.some(type => type === value)

const isPageMeta = (value: unknown): value is PageMeta =>
  typeof value === "object" &&
  value !== null &&
  "title" in value &&
  typeof value.title === "string" &&
  "path" in value &&
  typeof value.path === "string" &&
  value.path.startsWith("/") &&
  "group" in value &&
  isGroupLabel(value.group) &&
  (!("type" in value) || isPageType(value.type)) &&
  // The page's description: the JSDoc summary of `source`, or `description`
  // for a page that documents no single file
  (("source" in value && typeof value.source === "string") ||
    ("description" in value && typeof value.description === "string"))

const hasPageMeta = (module: unknown): module is { META: PageMeta } =>
  typeof module === "object" &&
  module !== null &&
  "META" in module &&
  isPageMeta(module.META)

const hasPageContent = (module: unknown): module is { default: PageContent } =>
  typeof module === "object" &&
  module !== null &&
  "default" in module &&
  typeof module.default === "function"

/**
 * Pair each page's `meta.ts` with its `index.mdx`, by their folder.
 *
 * @throws {TypeError} When a `meta.ts` exports no valid META, or its folder
 *   has no `index.mdx`
 *
 * @example
 * findKitPages()
 * // => [{ id: "button", meta: { title: "Button", … }, Content: ButtonPage }]
 */
const findKitPages = (): KitPage[] =>
  Object.entries(META_MODULES)
    .map(([metaPath, metaModule]) => {
      const pageDir = metaPath.slice(0, -"meta.ts".length)
      const contentModule = CONTENT_MODULES[`${pageDir}index.mdx`]

      if (!hasPageMeta(metaModule)) {
        throw new TypeError(
          `${metaPath} exports no META with a title, a path, a group, and a source or a description`
        )
      }

      if (!hasPageContent(contentModule)) {
        throw new TypeError(`${pageDir} has a meta.ts but no index.mdx`)
      }

      return {
        id: metaModule.META.path.slice(1),
        meta: metaModule.META,
        Content: contentModule.default,
      }
    })
    .toSorted((a, b) =>
      a.meta.title < b.meta.title ? -1 : a.meta.title > b.meta.title ? 1 : 0
    )

/** Each page of the kit, by title */
const KIT_PAGES = findKitPages()

export { KIT_PAGES }
export type { KitPage }
