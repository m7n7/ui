import { createContext } from "react"

/**
 * State type for the portal context
 */
type PortalContainerContextValue = {
  /** Container element where portals will be rendered */
  portalContainer: HTMLElement | null
}

/**
 * Context to share portal container across components
 */
const PortalContainerContext = createContext<
  PortalContainerContextValue | undefined
>(undefined)

export { PortalContainerContext }
export type { PortalContainerContextValue }
