import type { FC, ReactNode } from "react"

import { PagePickerContext } from "./context.ts"
import type { PagePickerContextValue } from "./context.ts"

type PagePickerProviderProps = {
  /** The metadata of every page, by its route id */
  pages: PagePickerContextValue
  children: ReactNode
}

/**
 * Give the page picker the metadata of every page. The app's root passes them,
 * since it alone knows every page.
 *
 * @example
 * <PagePickerProvider pages={PAGE_METAS}>
 *   <Outlet />
 * </PagePickerProvider>
 */
const PagePickerProvider: FC<PagePickerProviderProps> = ({
  pages,
  children,
}) => <PagePickerContext value={pages}>{children}</PagePickerContext>

export { PagePickerProvider }
export type { PagePickerProviderProps }
