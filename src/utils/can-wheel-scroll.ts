import { toWheelDelta } from "./wheel-delta.js"

/** Check if a scroll position can still move by a distance */
const hasRoom = (
  delta: number,
  { start, size, content }: { start: number; size: number; content: number }
): boolean =>
  (delta < 0 && start > 0) || (delta > 0 && Math.ceil(start + size) < content)

/**
 * Check if the wheel scrolls an element between its target and a container, eg. a long
 * list inside a node of a board. The container then leaves the wheel to it.
 *
 * @example
 * canWheelScroll(event, board) // => true, over a list with more items below
 */
const canWheelScroll = (event: WheelEvent, container: Element): boolean => {
  const { target } = event
  if (!(target instanceof Element)) return false

  const { deltaX, deltaY } = toWheelDelta(event)

  for (
    let element: Element | null = target;
    element !== null && element !== container;
    element = element.parentElement
  ) {
    const { overflowX, overflowY } = getComputedStyle(element)
    const canScroll = (overflow: string): boolean =>
      overflow === "auto" || overflow === "scroll"

    if (
      (canScroll(overflowY) &&
        hasRoom(deltaY, {
          start: element.scrollTop,
          size: element.clientHeight,
          content: element.scrollHeight,
        })) ||
      (canScroll(overflowX) &&
        hasRoom(deltaX, {
          start: element.scrollLeft,
          size: element.clientWidth,
          content: element.scrollWidth,
        }))
    ) {
      return true
    }
  }

  return false
}

export { canWheelScroll }
