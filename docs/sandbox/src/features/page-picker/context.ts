import type { PageMeta } from "@self/utils/page-meta.ts"
import type { RouteId } from "@self/utils/routes.ts"
import { createContext } from "react"

type PagePickerContextValue = Readonly<Record<RouteId, PageMeta>>

/**
 * The metadata of every page, by its route id. `undefined` outside
 * `PagePickerProvider`, so `usePageMetas` can tell
 */
const PagePickerContext = createContext<PagePickerContextValue | undefined>(
  undefined
)

export { PagePickerContext }
export type { PagePickerContextValue }
