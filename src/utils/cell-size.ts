/** The pixels of a cell */
type CellSize = Readonly<{ width: number; height: number }>

/** The pixels of a cell at 100%, as `--mtnt-unit-column` and `--mtnt-unit-row` set them */
const CELL: CellSize = { width: 8, height: 16 }

const parsePixels = (value: string, fallback: number): number => {
  const pixels = Number.parseFloat(value)

  return Number.isFinite(pixels) ? pixels : fallback
}

/**
 * Read the size of a cell where an element sits. A `data-mtnt-zoom` around it changes
 * the cell. Outside a `ThemeProvider`, it reads a cell at 100%.
 *
 * @example
 * // Inside an element with `data-mtnt-zoom="75"`
 * toCellSize(element) // => { width: 6, height: 12 }
 */
const toCellSize = (element: Element): CellSize => {
  const style = getComputedStyle(element)

  return {
    width: parsePixels(
      style.getPropertyValue("--mtnt-unit-column"),
      CELL.width
    ),
    height: parsePixels(style.getPropertyValue("--mtnt-unit-row"), CELL.height),
  }
}

export { CELL, toCellSize }
export type { CellSize }
