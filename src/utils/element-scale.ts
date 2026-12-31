/**
 * Read how much the transforms around an element scale it on the screen. Divide a
 * distance of the pointer by it, to get the pixels the element counts in.
 *
 * @example
 * // Inside an element with `transform: scale(0.5)`
 * toElementScale(element) // => 0.5
 */
const toElementScale = (element: Element): number => {
  const width =
    element instanceof HTMLElement ? element.offsetWidth : element.clientWidth

  return width === 0 ? 1 : element.getBoundingClientRect().width / width
}

export { toElementScale }
