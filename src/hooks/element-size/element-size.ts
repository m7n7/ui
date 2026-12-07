import { useLayoutEffect, useState } from "react"
import type { RefCallback } from "react"

type ElementSize = {
  /** The width of the content box, in pixels */
  width: number
  /** The height of the content box, in pixels */
  height: number
}

type UseElementSizeResult = readonly [
  /** The size of the element's content box, 0 × 0 until it mounts */
  size: ElementSize,
  /** Pass it to the element to measure. It measures whenever the element mounts */
  ref: RefCallback<HTMLElement>,
]

/**
 * Read the size of an element's content box, and render again when it
 * changes. Before the element mounts, and on a server render, it reads 0 × 0.
 *
 * @example
 * const [{ width }, ref] = useElementSize()
 * // width => 640
 *
 * <div ref={ref} />
 *
 * @see {@link useMergedRef} to give its ref to an element another hook needs too
 */
const useElementSize = (): UseElementSizeResult => {
  const [element, setElement] = useState<HTMLElement | null>(null)
  const [size, setSize] = useState<ElementSize>({ width: 0, height: 0 })

  useLayoutEffect(() => {
    if (element === null) return

    const observer = new ResizeObserver(([entry]) => {
      if (entry !== undefined) {
        const { width, height } = entry.contentRect
        setSize({ width, height })
      }
    })
    observer.observe(element)

    return () => {
      observer.disconnect()
    }
  }, [element])

  return [size, setElement] as const
}

export { useElementSize }
export type { ElementSize, UseElementSizeResult }
