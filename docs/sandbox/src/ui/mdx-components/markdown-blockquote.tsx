import { Callout } from "@asd14/ui"
import type { CalloutVariant } from "@asd14/ui"
import { Children, cloneElement, isValidElement } from "react"
import type { FC, ReactElement, ReactNode } from "react"

import { splitFirstLine } from "./utils/text.ts"

/** The variant of each GitHub alert, by its marker, eg. `[!TIP]` */
const ALERT_VARIANTS: Record<string, CalloutVariant> = {
  NOTE: "note",
  TIP: "tip",
  IMPORTANT: "important",
  WARNING: "warning",
  CAUTION: "caution",
}

const ALERT_MARKER = /^\[!([A-Z]+)\][ \t]*/

type Paragraph = ReactElement<{ children?: ReactNode }>

const isParagraph = (node: unknown): node is Paragraph =>
  isValidElement(node) && node.type === "p"

const isBlank = (nodes: readonly ReactNode[]): boolean =>
  nodes.every(node => typeof node === "string" && node.trim() === "")

/**
 * Render a GitHub alert as the kit's Callout, in the variant its marker names.
 * The text after the marker, on its line, is the Callout's title, as in
 * Obsidian. Any other blockquote stays a `blockquote`.
 *
 * @example
 * > [!TIP]
 * > Press / to search.
 *
 * > [!NOTE] WCAG 2.2
 * >
 * > - 4.5:1 for text (AA)
 */
const MarkdownBlockquote: FC<{ children?: ReactNode }> = ({ children }) => {
  const nodes = Children.toArray(children)
  const firstIndex = nodes.findIndex(node => isValidElement(node))
  const first = nodes[firstIndex]

  if (!isParagraph(first)) {
    return <blockquote>{children}</blockquote>
  }

  const [head, ...tail] = Children.toArray(first.props.children)
  const match = typeof head === "string" ? ALERT_MARKER.exec(head) : null
  const variant = match ? ALERT_VARIANTS[match[1] ?? ""] : undefined

  if (typeof head !== "string" || match === null || variant === undefined) {
    return <blockquote>{children}</blockquote>
  }

  // The rest of the marker's line is the title, the lines below it the text
  const [title, text] = splitFirstLine([head.slice(match[0].length), ...tail])
  const body = [
    ...(isBlank(text) ? [] : [cloneElement(first, undefined, ...text)]),
    ...nodes.slice(firstIndex + 1),
  ]

  return (
    <Callout variant={variant} title={isBlank(title) ? undefined : title}>
      {body}
    </Callout>
  )
}

export { MarkdownBlockquote }
