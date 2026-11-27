import { useViewportSize } from "../../hooks/viewport-size/hook.js"

type PopupPosition = {
  align: "start"
  sideOffset: number
  /** Pixels from each edge of the viewport to the column grid, plus one column */
  collisionPadding: { left: number; right: number } | undefined
}

/**
 * Place a popup on the grid: from its anchor's start, with no gap, one column
 * inside each edge of the viewport. The grid starts at the left edge of the
 * viewport, so the right inset also takes the part column the viewport ends
 * on. Pass the result to a Base UI Positioner: a popup that Base UI shifts
 * away from an edge keeps its edges on columns.
 *
 * It listens to the viewport's size, so call it in a component that mounts
 * only while the popup is open.
 *
 * @example
 * usePopupPosition(container)
 * // in a viewport 390px wide => { align: "start", sideOffset: 0, collisionPadding: { left: 8, right: 14 } }
 */
const usePopupPosition = (
  container: HTMLElement | null | undefined
): PopupPosition => {
  const { width } = useViewportSize()
  const column = container
    ? Number.parseFloat(
        getComputedStyle(container).getPropertyValue("--asd14-unit-column")
      )
    : Number.NaN

  return {
    align: "start",
    sideOffset: 0,
    collisionPadding: Number.isFinite(column)
      ? { left: column, right: (width % column) + column }
      : undefined,
  }
}

export { usePopupPosition }
export type { PopupPosition }
