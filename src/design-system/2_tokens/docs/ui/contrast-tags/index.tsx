/* eslint-disable react/forbid-dom-props --
   The tag takes the colors of two tokens, known at render */

import { Tag } from "@mtnt/ui"
import type { CSSProperties, FC } from "react"

type ContrastTagsProps = {
  /** A CSS color for the text, eg. `var(--mtnt-fg-primary)` */
  foreground: string
  /** A CSS color for the fill behind the text */
  background: string
  /** The contrast ratio of the text on its fill, `undefined` when unknown */
  ratio: number | undefined
}

/**
 * Show a tag in a text color on a fill, labelled with its contrast ratio. A
 * ratio under 4.5 adds a "low" tag, as color alone does not mark it.
 *
 * @example
 * <ContrastTags foreground="var(--mtnt-fg-primary)" background="var(--mtnt-bg-primary)" ratio={12.3} />
 */
const ContrastTags: FC<ContrastTagsProps> = ({
  foreground,
  background,
  ratio,
}) => (
  <span
    className="inline-flex items-center gap-1"
    style={
      {
        "--mtnt-tag-fg": foreground,
        "--mtnt-tag-bg": background,
      } as CSSProperties
    }>
    <Tag>{ratio === undefined ? "?" : `${ratio.toFixed(1)}:1`}</Tag>
    {ratio !== undefined && ratio < 4.5 ? (
      <Tag tone="error">low</Tag>
    ) : undefined}
  </span>
)

export { ContrastTags }
export type { ContrastTagsProps }
