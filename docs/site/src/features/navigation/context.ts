import type { PageMeta } from "@self/utils/page-meta.ts"
import { createContext } from "react"

type Navigation = {
  /** The metadata of every page */
  pages: readonly PageMeta[]
  /** Whether the palette that searches the pages shows */
  isSearchOpen: boolean
}

type NavigationActions = {
  setIsSearchOpen: (isSearchOpen: boolean) => void
}

type NavigationContextValue = readonly [Navigation, NavigationActions]

/**
 * The pages of the docs site, the state of the palette that searches them, and
 * its action. `undefined` outside `NavigationProvider`, so `useNavigation` can
 * detect a missing provider
 */
const NavigationContext = createContext<NavigationContextValue | undefined>(
  undefined
)

export { NavigationContext }
export type { Navigation, NavigationActions, NavigationContextValue }
