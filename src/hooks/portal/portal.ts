import { useContext } from "react"

import { PortalContainerContext } from "./context.js"

type UsePortalContainerFn = () => {
  /** The element popups render into: `undefined` outside a provider, `null` until it mounts */
  container: HTMLElement | null | undefined
  /** Whether a popup can render: outside a provider, or once its element mounts */
  isReady: boolean
}

/**
 * Read the container of the nearest `PortalContainerProvider`. Pass it to the
 * `container` of a Base UI portal: Base UI waits while it is `null`, and
 * renders into `<body>` while it is `undefined`.
 *
 * @example
 * const { container } = usePortalContainer()
 *
 * <BaseDialog.Portal container={container}>…</BaseDialog.Portal>
 */
const usePortalContainer: UsePortalContainerFn = () => {
  const state = useContext(PortalContainerContext)

  return {
    container: state?.portalContainer,
    isReady: state?.portalContainer !== null,
  }
}

export { usePortalContainer }
export type { UsePortalContainerFn }
