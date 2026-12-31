import { useLayoutEffect, useState } from "react"
import type { RefCallback } from "react"

import { toCellSize } from "../../utils/cell-size.js"

type ElementCells = {
  /** The width of the content box, in whole columns */
  columns: number
  /** The height of the content box, in whole rows */
  rows: number
}

type UseElementCellsResult = readonly [
  /** The size of the element's content box, 0 × 0 until it mounts */
  cells: ElementCells,
  /** Pass it to the element to measure. It measures whenever the element mounts */
  ref: RefCallback<HTMLElement>,
]

/**
 * Read the size of an element's content box in cells, and render again when it
 * changes. A zoom changes the pixels of the element and of its cell together, so it
 * does not render again.
 *
 * @example
 * const [{ columns }, ref] = useElementCells()
 * // columns => 80
 *
 * <div ref={ref} />
 *
 * @see {@link useElementSize} to read the size in pixels
 */
const useElementCells = (): UseElementCellsResult => {
  const [element, setElement] = useState<HTMLElement | null>(null)
  const [cells, setCells] = useState<ElementCells>({ columns: 0, rows: 0 })

  useLayoutEffect(() => {
    if (element === null) return

    const observer = new ResizeObserver(([entry]) => {
      if (entry === undefined) return

      const cell = toCellSize(element)
      const columns = Math.round(entry.contentRect.width / cell.width)
      const rows = Math.round(entry.contentRect.height / cell.height)

      setCells(current =>
        current.columns === columns && current.rows === rows
          ? current
          : { columns, rows }
      )
    })
    observer.observe(element)

    return () => {
      observer.disconnect()
    }
  }, [element])

  return [cells, setElement] as const
}

export { useElementCells }
export type { ElementCells, UseElementCellsResult }
