/**
 * The mark that highlights lines, in Shiki's notation: at the end of a line,
 * in a line comment, a block comment or a JSX comment. `:N` sets how many
 * lines it highlights
 */
const HIGHLIGHT_MARK =
  /\s*(?:\/\/ \[!code highlight(?::(\d+))?\]|\{\/\* \[!code highlight(?::(\d+))?\] \*\/\}|\/\* \[!code highlight(?::(\d+))?\] \*\/)$/

/**
 * Find the lines of code marked to highlight, and strip their marks, as
 * Shiki's `v3` matching does. A mark ends its line: `// [!code highlight]`,
 * `/* [!code highlight] *\/` or `{/* [!code highlight] *\/}`. A mark in the
 * middle of a line is code.
 *
 * A mark after code highlights its line. A mark alone on its line is removed,
 * and highlights the line below. `:N`, eg. `// [!code highlight:3]`, makes
 * it N lines, counted from the line it highlights first.
 *
 * @example
 * toHighlights("const a = 1\nconst b = 2 // [!code highlight]")
 * // => { code: "const a = 1\nconst b = 2", highlightedLines: [2] }
 *
 * toHighlights("// [!code highlight:2]\nonNotch: () => {\n  count++\n}")
 * // => { code: "onNotch: () => {\n  count++\n}", highlightedLines: [1, 2] }
 */
const toHighlights = (
  code: string
): { code: string; highlightedLines: number[] } => {
  const lines: string[] = []
  const highlighted = new Set<number>()

  for (const line of code.split("\n")) {
    const match = HIGHLIGHT_MARK.exec(line)

    if (match === null) {
      lines.push(line)
      continue
    }

    const count = Number(match[1] ?? match[2] ?? match[3] ?? 1)
    const text = line.replace(HIGHLIGHT_MARK, "")
    // The line it highlights first: its own, or the next one kept
    const first = lines.length + 1

    if (text.trim() !== "") lines.push(text)
    for (let index = 0; index < count; index++) highlighted.add(first + index)
  }

  return {
    code: lines.join("\n"),
    highlightedLines: [...highlighted]
      .filter(number => number <= lines.length)
      .sort((left, right) => left - right),
  }
}

export { toHighlights }
