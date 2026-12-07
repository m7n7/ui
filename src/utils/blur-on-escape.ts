import type { KeyboardEvent } from "react"

/**
 * Leave a focused field on Esc, as Combobox does with its list closed. A key
 * another handler already took, eg. to close a popup, stays with it.
 *
 * @example
 * <input onKeyDown={blurOnEscape} />
 */
const blurOnEscape = (event: KeyboardEvent<HTMLElement>): void => {
  if (event.key === "Escape" && !event.defaultPrevented) {
    event.currentTarget.blur()
  }
}

export { blurOnEscape }
