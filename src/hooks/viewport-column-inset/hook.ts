import { useViewportSize } from "../viewport-size/hook.js"

type ViewportColumnInset = {
  /** Pixels from the left edge of the viewport to its column */
  left: number
  /** Pixels from the right edge of the viewport to its column */
  right: number
}

type UseViewportColumnInsetFn = (props: {
  /**
   * The element whose `--asd14-unit-column` sets the column, eg. the portal
   * container. Without it, the hook returns `undefined`
   */
  element: HTMLElement | null | undefined
  /**
   * Whole columns to keep free inside each edge
   *
   * @default 1
   */
  columns?: number
}) => ViewportColumnInset | undefined

/**
 * Return the pixels from each edge of the viewport to the column grid, plus
 * `columns` more columns. The grid starts at the left edge of the viewport. Pass it as the `collisionPadding` of a Base UI
 * Positioner: a popup that Base UI shifts away from an edge keeps its edges on
 * columns.
 *
 * @example
 * const inset = useViewportColumnInset({ element: container, columns: 1 })
 * // in a viewport 390px wide => { left: 8, right: 14 }
 */
const useViewportColumnInset: UseViewportColumnInsetFn = ({
  element,
  columns = 1,
}) => {
  const { width } = useViewportSize()

  if (!element) {
    return undefined
  }

  const column = Number.parseFloat(
    getComputedStyle(element).getPropertyValue("--asd14-unit-column")
  )

  if (!Number.isFinite(column)) {
    return undefined
  }

  return {
    left: columns * column,
    right: (width % column) + columns * column,
  }
}

export { useViewportColumnInset }
export type { UseViewportColumnInsetFn, ViewportColumnInset }
