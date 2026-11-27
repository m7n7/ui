import type { ComponentType } from "react"

import { GROUP_LABELS } from "./page-meta.ts"
import type { GroupLabel, PageMeta } from "./page-meta.ts"

/**
 * An MDX page. `components` takes any component, eg. `Example` with its own
 * props: MDX passes each the props its tag writes
 */
type PageContent = ComponentType<{
  components?: Readonly<Record<string, ComponentType<never>>>
}>

type ComponentPage = {
  /** The name of the component's folder, eg. `"password-input"` */
  id: string
  meta: PageMeta
  Content: PageContent
}

/*
 * Each component's page lives with its code, in
 * `src/components/<name>/docs/`: `meta.ts` exports its META, and `index.mdx`
 * renders it. The docs site finds them by that place, so a new page needs no
 * line here or in the router
 */
const META_MODULES = import.meta.glob(
  "../../../../src/components/*/docs/meta.ts",
  { eager: true }
)

const CONTENT_MODULES = import.meta.glob(
  "../../../../src/components/*/docs/index.mdx",
  { eager: true }
)

const isGroupLabel = (value: unknown): value is GroupLabel =>
  GROUP_LABELS.some(label => label === value)

const isPageMeta = (value: unknown): value is PageMeta =>
  typeof value === "object" &&
  value !== null &&
  "title" in value &&
  typeof value.title === "string" &&
  "path" in value &&
  typeof value.path === "string" &&
  value.path.startsWith("/") &&
  "group" in value &&
  isGroupLabel(value.group)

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
 * Pair each component's `meta.ts` with its `index.mdx`, by their folder.
 *
 * @throws {TypeError} When a `meta.ts` exports no valid META, or its folder
 *   has no `index.mdx`
 *
 * @example
 * findComponentPages()
 * // => [{ id: "button", meta: { title: "Button", … }, Content: ButtonPage }]
 */
const findComponentPages = (): ComponentPage[] =>
  Object.entries(META_MODULES)
    .map(([metaPath, metaModule]) => {
      const pageDir = metaPath.slice(0, -"meta.ts".length)
      const contentModule = CONTENT_MODULES[`${pageDir}index.mdx`]

      if (!hasPageMeta(metaModule)) {
        throw new TypeError(
          `${metaPath} exports no META with a title, a path and a group`
        )
      }

      if (!hasPageContent(contentModule)) {
        throw new TypeError(`${pageDir} has a meta.ts but no index.mdx`)
      }

      return {
        id: pageDir.split("/").at(-3) ?? pageDir,
        meta: metaModule.META,
        Content: contentModule.default,
      }
    })
    .toSorted((a, b) =>
      a.meta.title < b.meta.title ? -1 : a.meta.title > b.meta.title ? 1 : 0
    )

/** The page of each component, by title */
const COMPONENT_PAGES = findComponentPages()

export { COMPONENT_PAGES }
export type { ComponentPage }
