import { useContext } from "react"

import { PagePickerContext } from "./context.ts"
import type { PagePickerContextValue } from "./context.ts"

/**
 * Read the metadata of every page, by its route id.
 *
 * @throws {Error} Outside `PagePickerProvider`
 *
 * @example
 * const pages = usePageMetas()
 * pages.box.title
 * // => "Box"
 */
const usePageMetas = (): PagePickerContextValue => {
  const context = useContext(PagePickerContext)

  if (context === undefined) {
    throw new Error("usePageMetas needs PagePickerProvider above it")
  }

  return context
}

export { usePageMetas }
