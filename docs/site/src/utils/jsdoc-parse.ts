import { trimEnd } from "@asd14/m"

/**
 * Find the summary in the lines of a JSDoc: its text up to the first blank line
 * or tag, on one line.
 *
 * @example
 * findCommentSummary(findCommentLines(buttonSource, "Button"))
 * // => "A rectangle of various looks, tones and sizes, which the user clicks to run an action."
 */
const findCommentSummary = (lines: readonly string[]): string => {
  const endIndex = lines.findIndex(text => text === "" || text.startsWith("@"))

  return (endIndex === -1 ? lines : lines.slice(0, endIndex)).join(" ")
}

/**
 * Find the text of each `@<tag>` in the lines of a JSDoc: the rest of its line,
 * and the lines below it up to a blank line or the next tag, on one line.
 *
 * @example
 * findTagTexts(["@throws {Error} When the key", "  is bound twice", "@see …"], "throws")
 * // => ["{Error} When the key is bound twice"]
 */
const findTagTexts = (lines: readonly string[], tag: string): string[] =>
  lines.reduce<{ texts: string[]; isInTag: boolean }>(
    ({ texts, isInTag }, text) => {
      if (text.startsWith(`@${tag} `)) {
        return {
          texts: [...texts, text.slice(tag.length + 2).trim()],
          isInTag: true,
        }
      }

      const last = texts.at(-1)

      if (
        isInTag &&
        last !== undefined &&
        text !== "" &&
        !text.startsWith("@")
      ) {
        return {
          texts: [...texts.slice(0, -1), `${last} ${text.trim()}`],
          isInTag: true,
        }
      }

      return { texts, isInTag: false }
    },
    { texts: [], isInTag: false }
  ).texts

/** A block of a JSDoc's description: a paragraph, or a list of `- ` items */
type ProseBlock =
  { type: "paragraph"; text: string } | { type: "list"; items: string[] }

/** Join the wrapped lines of a block into one line */
const unwrap = (text: string): string => text.replaceAll(/\s*\n\s*/g, " ")

/**
 * Find the description in the lines of a JSDoc: the paragraphs and the lists
 * after its summary, up to the first tag. A line that starts with
 * `- ` starts a list item, and the lines under it continue it.
 *
 * @example
 * findCommentDescription(findCommentLines(controlledStateSource, "useControlledState"))
 * // => [{ type: "list", items: ["With `isControlled: false`, the component holds the value, …", …] }]
 */
const findCommentDescription = (lines: readonly string[]): ProseBlock[] => {
  const tagIndex = lines.findIndex(text => text.startsWith("@"))
  const body = tagIndex === -1 ? lines : lines.slice(0, tagIndex)
  const summaryEnd = body.indexOf("")

  if (summaryEnd === -1) return []

  return body
    .slice(summaryEnd)
    .join("\n")
    .split(/\n\s*\n/)
    .map(block => block.trim())
    .filter(block => block !== "")
    .map((block): ProseBlock =>
      block.startsWith("- ")
        ? {
            type: "list",
            items: block.split(/\n(?=- )/).map(item => unwrap(item.slice(2))),
          }
        : { type: "paragraph", text: unwrap(block) }
    )
}

/**
 * Find the `@example` tags in the lines of a JSDoc: the code under
 * each, up to the next tag, without the blank lines at its end.
 *
 * @example
 * findCommentExamples(findCommentLines(buttonSource, "Button"))
 * // => ['<Button onClick={save}>Save</Button>']
 */
const findCommentExamples = (lines: readonly string[]): string[] =>
  lines
    .reduce<string[][]>((examples, text) => {
      if (text.startsWith("@example")) return [...examples, []]
      if (text.startsWith("@")) return [...examples, ["@"]]

      const last = examples.at(-1)
      if (last === undefined || last[0] === "@") return examples

      return [...examples.slice(0, -1), [...last, text]]
    }, [])
    .filter(lines => lines[0] !== "@")
    .map(lines => lines.join("\n").trimEnd())
    .filter(code => code !== "")

/** A related component, from a `@see {@link Name} reason` tag */
type CommentSee = {
  /** The component's name, eg. `Link` */
  name: string
  /** Why the reader would pick it, eg. "to go to a page" */
  reason: string
}

const SEE_TEXT = /^\{@link (\w+)\}\s*(.*)$/

/**
 * Find the `@see {@link Name} reason` tags in the lines of a JSDoc. A
 * reason may wrap onto the lines below its tag, up to a blank line or the next
 * tag. It drops the period the JSDoc lint ends a tag with, as a list item
 * ends with none.
 *
 * @example
 * findCommentSees(findCommentLines(buttonSource, "Button"))
 * // => [{ name: "Link", reason: "to go to a page, in a button's look" }]
 */
const findCommentSees = (lines: readonly string[]): CommentSee[] =>
  findTagTexts(lines, "see").flatMap(text => {
    const [, seeName, reason] = SEE_TEXT.exec(text) ?? []

    return seeName === undefined
      ? []
      : [{ name: seeName, reason: trimEnd({ chars: "." }, reason ?? "") }]
  })

/** An error a declaration throws, from a `@throws {Type} reason` tag */
type CommentThrow = {
  /** The error's class, eg. `TypeError` */
  type: string
  /** When it throws, eg. "Outside a `KeyboardProvider`" */
  reason: string
}

const THROWS_TEXT = /^\{(\w+)\}\s*(.*)$/

/**
 * Find the `@throws {Type} reason` tags in the lines of a JSDoc. A
 * reason may wrap onto the lines below its tag, up to a blank line or the next
 * tag. It drops the period the JSDoc lint ends a tag with, as a list item
 * ends with none.
 *
 * @example
 * findCommentThrows(findCommentLines(keyboardSource, "useKeyboard"))
 * // => [{ type: "Error", reason: "Outside a `KeyboardProvider`, or when a key is bound twice in the layer" }]
 */
const findCommentThrows = (lines: readonly string[]): CommentThrow[] =>
  findTagTexts(lines, "throws").flatMap(text => {
    const [, type, reason] = THROWS_TEXT.exec(text) ?? []

    return type === undefined
      ? []
      : [{ type, reason: trimEnd({ chars: "." }, reason ?? "") }]
  })

export {
  findCommentDescription,
  findCommentExamples,
  findCommentSees,
  findCommentSummary,
  findCommentThrows,
  findTagTexts,
}
export type { CommentSee, CommentThrow, ProseBlock }
