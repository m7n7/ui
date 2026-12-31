/**
 * Check if a parent of an element scrolls up and down, eg. the page around it.
 *
 * @example
 * isInScroller(element) // => true, on a page longer than the window
 */
const isInScroller = (element: Element): boolean => {
  for (
    let parent = element.parentElement;
    parent !== null;
    parent = parent.parentElement
  ) {
    const isPage = parent === element.ownerDocument.scrollingElement
    const { overflowY } = getComputedStyle(parent)
    const canScroll = isPage
      ? overflowY !== "hidden" && overflowY !== "clip"
      : overflowY === "auto" || overflowY === "scroll"

    if (canScroll && parent.scrollHeight > parent.clientHeight) return true
  }

  return false
}

export { isInScroller }
