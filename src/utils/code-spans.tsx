import type { ReactNode } from "react"

/**
 * Turn each part of a text between backticks into a `code` element, as
 * Markdown does for inline code. A backtick with no partner stays text.
 *
 * @example
 * toCodeSpans("Pass `size` to pick one.")
 * // => ["Pass ", <code>size</code>, " to pick one."]
 */
const toCodeSpans = (text: string): ReactNode[] => {
  const parts = text.split("`")

  // An odd number of backticks splits into an even number of parts: the last
  // backtick has no partner, so it joins its neighbors back as text
  if (parts.length % 2 === 0) {
    const last = parts.pop() ?? ""
    parts[parts.length - 1] = `${parts.at(-1) ?? ""}\`${last}`
  }

  return parts
    .map((part, index) =>
      index % 2 === 1 ? <code key={index}>{part}</code> : part
    )
    .filter(node => node !== "")
}

export { toCodeSpans }
