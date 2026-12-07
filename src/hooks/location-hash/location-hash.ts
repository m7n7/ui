import { useSyncExternalStore } from "react"

/**
 * The hash of the page's URL, with its `#`, eg. `#install`. An empty string
 * when the URL has none
 */
type UseLocationHashResult = string

const subscribe = (onChange: () => void) => {
  window.addEventListener("hashchange", onChange)
  window.addEventListener("popstate", onChange)

  return () => {
    window.removeEventListener("hashchange", onChange)
    window.removeEventListener("popstate", onChange)
  }
}

/**
 * Read the hash of the page's URL, and render again when it changes.
 *
 * Unlike CSS `:target`, it sees the hash a page opens with before the element
 * it names renders, and a hash that a router sets with `history.pushState`.
 * `history.pushState` and `history.replaceState` fire no event, so after
 * either, dispatch a `hashchange` event to tell it.
 *
 * @example
 * const hash = useLocationHash()
 * <span id="install" data-is-target={hash === "#install" || undefined} />
 *
 * @example
 * // Set the hash, and keep the page still
 * history.replaceState(history.state, "", "#install")
 * dispatchEvent(new HashChangeEvent("hashchange"))
 */
const useLocationHash = (): UseLocationHashResult =>
  useSyncExternalStore(subscribe, () => window.location.hash)

export { useLocationHash }
export type { UseLocationHashResult }
