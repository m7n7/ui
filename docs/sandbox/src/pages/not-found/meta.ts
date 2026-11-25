import type { PageMeta } from "@self/utils/page-meta.ts"

// The picker lists no such page, so it has no group
const META: Pick<PageMeta, "title" | "path"> = {
  title: "Page not found",
  path: "*",
}

export { META }
