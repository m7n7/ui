/**
 * Find the summary of the comment above a `const`: its text up to the first
 * blank line or tag, on one line.
 *
 * @example
 * findCommentSummary(buttonSource, "Button")
 * // => "A rectangle of various looks, tones and sizes, which the user clicks to run an action."
 */
const findCommentSummary = (source: string, name: string): string => {
  const lines = source.split("\n")
  const declarationIndex = lines.findIndex(
    line =>
      line.startsWith(`const ${name}:`) || line.startsWith(`const ${name} =`)
  )

  if (lines[declarationIndex - 1] !== " */") {
    return ""
  }

  const commentStartIndex = lines.lastIndexOf("/**", declarationIndex)
  const summaryLines: string[] = []

  for (const line of lines.slice(commentStartIndex + 1, declarationIndex - 1)) {
    const text = line.replace(/^ \* ?/, "")

    if (text === "" || text.startsWith("@")) {
      break
    }

    summaryLines.push(text)
  }

  return summaryLines.join(" ")
}

export { findCommentSummary }
