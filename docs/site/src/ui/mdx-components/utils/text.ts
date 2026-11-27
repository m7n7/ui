import { Children, isValidElement } from "react"
import type { ReactNode } from "react"

/**
 * Read the text of a React node, without its markup.
 *
 * @example
 * toText(["The ", <code>gap</code>, " utility"])
 * // => "The gap utility"
 */
const toText = (node: ReactNode): string =>
  Children.toArray(node)
    .map(child => {
      if (typeof child === "string" || typeof child === "number") {
        return String(child)
      }

      return isValidElement<{ children?: ReactNode }>(child)
        ? toText(child.props.children)
        : ""
    })
    .join("")

/**
 * Turn the text of a heading into its anchor, as GitHub does: lowercase,
 * without punctuation, a hyphen for each space.
 *
 * @example
 * toSlug("ASCII drawings")
 * // => "ascii-drawings"
 */
const toSlug = (text: string): string =>
  text
    .trim()
    .toLowerCase()
    .replaceAll(/[^\p{L}\p{N}\s_-]/gu, "")
    .replaceAll(/\s/g, "-")

/**
 * Split the nodes of a paragraph at the end of its first line: the first
 * newline in a string node. Without a newline, the whole paragraph is the
 * first line.
 *
 * @example
 * splitFirstLine(["WCAG ", <code>2.2</code>, "\n4.5:1 for text"])
 * // => [["WCAG ", <code>2.2</code>, ""], ["4.5:1 for text"]]
 */
const splitFirstLine = (
  nodes: readonly ReactNode[]
): [ReactNode[], ReactNode[]] => {
  const index = nodes.findIndex(
    node => typeof node === "string" && node.includes("\n")
  )
  const node = nodes[index]

  if (typeof node !== "string") {
    return [[...nodes], []]
  }

  const at = node.indexOf("\n")

  return [
    [...nodes.slice(0, index), node.slice(0, at)],
    [node.slice(at + 1), ...nodes.slice(index + 1)],
  ]
}

export { splitFirstLine, toSlug, toText }
