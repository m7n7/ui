import { useEffect, useState } from "react"

type ViewportSize = {
  /** Without the vertical scrollbar, as `document.documentElement.clientWidth` */
  width: number
  /** Without the horizontal scrollbar */
  height: number
}

type UseViewportSizeFn = (props?: {
  /**
   * Milliseconds without a resize before the size updates
   *
   * @default 100
   */
  delay?: number
}) => ViewportSize

const readViewportSize = (): ViewportSize => ({
  width: document.documentElement.clientWidth,
  height: document.documentElement.clientHeight,
})

/**
 * Read the size of the viewport without its scrollbars. While the window
 * resizes, the size waits until no resize came for `delay` milliseconds.
 *
 * @example
 * const { width } = useViewportSize()
 * // => 1280
 */
const useViewportSize: UseViewportSizeFn = ({ delay = 100 } = {}) => {
  const [size, setSize] = useState(readViewportSize)

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout> | undefined

    const handleResize = () => {
      clearTimeout(timeout)
      timeout = setTimeout(() => {
        setSize(readViewportSize())
      }, delay)
    }

    window.addEventListener("resize", handleResize)

    return () => {
      clearTimeout(timeout)
      window.removeEventListener("resize", handleResize)
    }
  }, [delay])

  return size
}

export { useViewportSize }
export type { UseViewportSizeFn, ViewportSize }
