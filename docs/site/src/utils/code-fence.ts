import { drop, dropLast, first, join, last } from "@asd14/m/array"
import { split } from "@asd14/m/string"

/** A fenced block of Markdown: the language after its fence, and its code */
type CodeFence = {
  /** The word after the opening fence, eg. `tsx`, or `""` without one */
  language: string
  /** The lines between the fences */
  code: string
}

/** An opening fence: its group is the language, before any meta */
const OPENING_FENCE = /^```(\w*)(?:\s.*)?$/

/**
 * Find the fenced block of Markdown a text is, from its first line to its
 * last: the language after the opening fence, and the code between the
 * fences. A text that is not one fenced block has none.
 *
 * @example
 * findCodeFence("```tsx\n<Box />\n```")
 * // => { language: "tsx", code: "<Box />" }
 *
 * findCodeFence("<Box />")
 * // => undefined
 */
const findCodeFence = (text: string): CodeFence | undefined => {
  const lines = split("\n", text)
  const language = OPENING_FENCE.exec(first(lines) ?? "")?.[1]

  if (language === undefined || lines.length < 2 || last(lines) !== "```") {
    return undefined
  }

  return { language, code: join("\n", dropLast(1, drop(1, lines))) }
}

export { findCodeFence }
export type { CodeFence }
