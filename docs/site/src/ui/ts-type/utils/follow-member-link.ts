import type { MouseEvent } from "react"

/**
 * Follow a link to a member's line, and keep the page still when the line is
 * already in view: the URL names the line, and the line's highlight shows. A
 * line out of view scrolls into view, as a plain link does.
 *
 * In view, it sets the hash with `history.replaceState`, which the router
 * does not see. The router's `ScrollRestoration` scrolls every hash it sees to
 * the top of the page.
 *
 * @example
 * <Link href="#UseDragGestureProps-onMove-delta" onClick={followMemberLink}>
 *   DragDelta
 * </Link>
 */
const followMemberLink = (event: MouseEvent<HTMLAnchorElement>): void => {
  const { hash } = event.currentTarget
  const line = document.getElementById(decodeURIComponent(hash.slice(1)))

  if (line === null) return

  const { top, bottom } = line.getBoundingClientRect()
  if (top < 0 || bottom > window.innerHeight) return

  event.preventDefault()
  window.history.replaceState(window.history.state, "", hash)
  // replaceState fires no event, so tell useLocationHash, which the highlight
  // reads
  window.dispatchEvent(new HashChangeEvent("hashchange"))
}

export { followMemberLink }
