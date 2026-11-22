import { useMemo, useState } from "react"
import type { FC, ReactNode } from "react"

import { PortalContainerContext } from "./context.js"
import type { PortalContainerContextValue } from "./context.js"

type PortalContainerProviderProps = {
  children: ReactNode
}

/**
 * Render an element after the children, and share it as the container popups
 * render into, eg. a Dialog's. A popup there takes the styles of the
 * provider's parent.
 *
 * @example
 * ```tsx
 * <PortalContainerProvider>
 *   <App />
 * </PortalContainerProvider>
 * ```
 */
const PortalContainerProvider: FC<PortalContainerProviderProps> = ({
  children,
}) => {
  // The element mounts after the first render: `null` until then
  const [portalContainer, setPortalContainer] = useState<HTMLElement | null>(
    null
  )
  const value = useMemo<PortalContainerContextValue>(
    () => ({ portalContainer }),
    [portalContainer]
  )

  return (
    <PortalContainerContext value={value}>
      {children}
      <div ref={setPortalContainer} />
    </PortalContainerContext>
  )
}

PortalContainerProvider.displayName = "ASD14PortalContainerProvider"

export { PortalContainerProvider }
export type { PortalContainerProviderProps }
