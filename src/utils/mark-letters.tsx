import type { ReactNode } from "react"

/**
 * Wrap each run of the letters at `indexes` in a `mark`, eg. the letters a
 * fuzzy query matched. The other letters stay text.
 *
 * @example
 * markLetters("CodeBlock", [0, 4], { className: css["match"] })
 * // => [<mark>C</mark>, "ode", <mark>B</mark>, "lock"]
 */
const markLetters = (
  text: string,
  indexes: readonly number[],
  { className }: { className?: string } = {}
): ReactNode[] => {
  const marked = new Set(indexes)
  const runs: { text: string; isMatch: boolean }[] = []

  for (let index = 0; index < text.length; index++) {
    const isMatch = marked.has(index)
    const lastRun = runs.at(-1)

    if (lastRun?.isMatch === isMatch) {
      lastRun.text += text.charAt(index)
    } else {
      runs.push({ text: text.charAt(index), isMatch })
    }
  }

  return runs.map((run, index) =>
    run.isMatch ? (
      <mark key={index} className={className}>
        {run.text}
      </mark>
    ) : (
      run.text
    )
  )
}

export { markLetters }
