import { debounce } from "@asd14/m/function"
import { useCallback, useMemo, useSyncExternalStore } from "react"

type ViewportSize = {
  /** Without the vertical scrollbar, as `document.documentElement.clientWidth` */
  width: number
  /** Without the horizontal scrollbar */
  height: number
}

type UseViewportSizeFn = (props?: {
  /**
   * Milliseconds without a resize before the component renders again
   *
   * @default 100
   */
  delay?: number
}) => ViewportSize

const readWidth = () => document.documentElement.clientWidth
const readHeight = () => document.documentElement.clientHeight
const readServerSize = () => 0

/**
 * Read the size of the viewport without its scrollbars. While the window
 * resizes, the component renders again once no resize came for `delay`
 * milliseconds. A server render, and the hydration after it, read 0 × 0.
 *
 * @example
 * const { width } = useViewportSize()
 * // => 1280
 */
const useViewportSize: UseViewportSizeFn = ({ delay = 100 } = {}) => {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const handleResize = debounce({ wait: delay }, onChange)

      window.addEventListener("resize", handleResize)

      return () => {
        window.removeEventListener("resize", handleResize)
      }
    },
    [delay]
  )

  // Each snapshot is a number, which React compares by value, so it needs no
  // cache to stay the same between renders
  const width = useSyncExternalStore(subscribe, readWidth, readServerSize)
  const height = useSyncExternalStore(subscribe, readHeight, readServerSize)

  // The same object until a size changes, eg. for a dependency array
  return useMemo(() => ({ width, height }), [width, height])
}

export { useViewportSize }
export type { UseViewportSizeFn, ViewportSize }
