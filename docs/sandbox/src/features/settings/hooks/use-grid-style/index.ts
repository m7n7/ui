import type { GridStyle } from "@asd14/ui"
import { useLocalState } from "@asd14/ui/hooks"

const isGridStyle = (value: unknown): value is GridStyle =>
  value === "lines" || value === "chessboard"

// Outside the hook, so `useLocalState` parses only a new stored value
const GRID_STYLE_PROPS = {
  isValid: isGridStyle,
  defaultValue: "lines" as const,
}

/**
 * Keep the style of the grid, of the page and of each GridBlock, in
 * `localStorage`. A stored value that is no longer a choice reads as lines.
 *
 * @example
 * const [gridStyle, setGridStyle] = useGridStyle()
 *
 * <GridBlock gridStyle={gridStyle} />
 */
const useGridStyle = () =>
  useLocalState<GridStyle>("asd14-sandbox-grid-style", GRID_STYLE_PROPS)

export { isGridStyle, useGridStyle }
