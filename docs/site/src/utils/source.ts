/**
 * Find the lines of the comment above a `const`, without the ` * ` margin. A
 * `const` with no comment above it has none.
 *
 * @example
 * findCommentLines(buttonSource, "Button")
 * // => ["A rectangle of various looks, …", "an action.", "", "@see {@link Link} …", …]
 */
const findCommentLines = (source: string, name: string): string[] => {
  const lines = source.split("\n")
  const declarationIndex = lines.findIndex(
    line =>
      line.startsWith(`const ${name}:`) || line.startsWith(`const ${name} =`)
  )

  if (lines[declarationIndex - 1] !== " */") {
    return []
  }

  const commentStartIndex = lines.lastIndexOf("/**", declarationIndex)

  return lines
    .slice(commentStartIndex + 1, declarationIndex - 1)
    .map(line => line.replace(/^ \* ?/, ""))
}

/**
 * Find the summary of the comment above a `const`: its text up to the first
 * blank line or tag, on one line.
 *
 * @example
 * findCommentSummary(buttonSource, "Button")
 * // => "A rectangle of various looks, tones and sizes, which the user clicks to run an action."
 */
const findCommentSummary = (source: string, name: string): string => {
  const lines = findCommentLines(source, name)
  const endIndex = lines.findIndex(text => text === "" || text.startsWith("@"))

  return (endIndex === -1 ? lines : lines.slice(0, endIndex)).join(" ")
}

/** A related component, from a `@see {@link Name} reason` tag */
type CommentSee = {
  /** The component's name, eg. `Link` */
  name: string
  /** Why the reader would pick it, eg. "to go to a page" */
  reason: string
}

const SEE_TAG = /^@see \{@link (\w+)\}\s*(.*)$/

/**
 * Find the `@see {@link Name} reason` tags of the comment above a `const`. A
 * reason may wrap onto the lines below its tag, up to a blank line or the next
 * tag. It drops the period the JSDoc lint ends a tag with, as a list item
 * ends with none.
 *
 * @example
 * findCommentSees(buttonSource, "Button")
 * // => [{ name: "Link", reason: "to go to a page, in a button's look" }]
 */
const findCommentSees = (source: string, name: string): CommentSee[] =>
  findCommentLines(source, name)
    .reduce<{
      sees: CommentSee[]
      isInSee: boolean
    }>(
      ({ sees, isInSee }, text) => {
        const [, seeName, reason] = SEE_TAG.exec(text) ?? []

        if (seeName !== undefined) {
          return {
            sees: [...sees, { name: seeName, reason: reason ?? "" }],
            isInSee: true,
          }
        }

        const last = sees.at(-1)

        if (isInSee && last && text !== "" && !text.startsWith("@")) {
          return {
            sees: [
              ...sees.slice(0, -1),
              { ...last, reason: `${last.reason} ${text.trim()}` },
            ],
            isInSee: true,
          }
        }

        return { sees, isInSee: false }
      },
      { sees: [], isInSee: false }
    )
    .sees.map(see => ({ ...see, reason: see.reason.replace(/\.$/, "") }))

export { findCommentSees, findCommentSummary }
export type { CommentSee }
