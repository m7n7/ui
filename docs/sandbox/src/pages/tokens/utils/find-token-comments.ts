/**
 * Find the comment above each custom property of a style sheet, by name. A
 * comment covers the declarations under it, up to a blank line or the next
 * comment. Its text is on one line.
 *
 * @example
 * findTokenComments(semanticCssSource)
 * // => { "--asd14-color-accent": "The color of the kit's main action and focus" }
 */
const findTokenComments = (source: string): Record<string, string> => {
  const comments: Record<string, string> = {}
  let words: string[] = []
  let isOpen = false
  let current: string | undefined

  for (const line of source.split("\n")) {
    const text = line.trim()

    if (isOpen || text.startsWith("/*")) {
      if (!isOpen) words = []
      isOpen = !text.includes("*/")
      words.push(
        text
          .replace(/^\/\*/, "")
          .replace(/\*\/.*$/, "")
          .trim()
      )
      if (!isOpen) current = words.filter(Boolean).join(" ")
      continue
    }

    if (text === "") current = undefined

    const name = /^(--[\w-]+)\s*:/.exec(text)?.[1]

    if (name !== undefined && current !== undefined) comments[name] = current
  }

  return comments
}

export { findTokenComments }
