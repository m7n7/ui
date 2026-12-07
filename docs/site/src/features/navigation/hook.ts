import { useContext } from "react"

import { NavigationContext } from "./context.ts"
import type { NavigationContextValue } from "./context.ts"

/**
 * Read the pages of the docs site, the state of the palette that searches
 * them, and its action, in the shape of `useState`.
 *
 * @throws {Error} Outside `NavigationProvider`
 *
 * @example
 * const [{ pages }, { setIsSearchOpen }] = useNavigation()
 */
const useNavigation = (): NavigationContextValue => {
  const context = useContext(NavigationContext)

  if (context === undefined) {
    throw new Error("useNavigation needs NavigationProvider above it")
  }

  return context
}

export { useNavigation }
