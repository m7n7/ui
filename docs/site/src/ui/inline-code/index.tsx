import type { FC } from "react"

type InlineCodeProps = {
  /** Text with each code span between backticks, eg. "Pass `size`" */
  text: string
}

/**
 * Text with each part between backticks rendered as code, as in Markdown.
 * The kit's global styles give each `code` its fill.
 *
 * @example
 * <InlineCode text="Pass `size` to pick one." />
 */
const InlineCode: FC<InlineCodeProps> = ({ text }) =>
  text
    .split("`")
    .map((part, index) =>
      index % 2 === 1 ? <code key={index}>{part}</code> : part
    )

export { InlineCode }
export type { InlineCodeProps }
