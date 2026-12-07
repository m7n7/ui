import type { FC, ReactNode } from "react"

import css from "./tag.module.css"
import { cn } from "../../utils/cn.js"
import type { Tone } from "../types.js"

type TagShape =
  "square" | "round" | "triangle" | "ribbon" | "slant-top" | "slant-bottom"

type TagProps = {
  /** The label, eg. "tsx". The tag shows it in uppercase */
  children: ReactNode
  /**
   * The outline. Each end of the tag draws it inside its column of padding,
   * so the size stays whole cells
   *
   * @default "square"
   */
  shape?: TagShape
  /**
   * The role color: the fill is `--asd14-color-<tone>`, the text
   * `--asd14-color-on-<tone>`. Without a tone, the tag reads `--asd14-tag-bg` and
   * `--asd14-tag-fg`, which a parent can set to any two colors
   */
  tone?: Tone
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
}

/**
 * Short label in reverse video, eg. a language or a status. It is one row
 * high, with one column of padding on each side.
 *
 * @example
 * <Tag>tsx</Tag>
 * <Tag shape="round" tone="success">passed</Tag>
 */
const Tag: FC<TagProps> = ({ children, shape = "square", tone, className }) => (
  <span
    className={cn(
      css["base"],
      css[shape],
      tone !== undefined && css["has-tone"],
      tone !== undefined && `tone-${tone}`,
      className
    )}>
    {children}
  </span>
)

Tag.displayName = "ASD14Tag"

export { Tag }
export type { TagProps, TagShape }
