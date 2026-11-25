import type { ComponentPropsWithoutRef, FC } from "react"

import css from "./heading.module.css"
import { cn } from "../../utils/cn.js"

type HeadingLevel = 1 | 2 | 3

type HeadingProps = ComponentPropsWithoutRef<"h1"> & {
  /** Rank of the heading, `1` renders an `h1` */
  level: HeadingLevel
  /**
   * Whether one row of `═` draws under the heading, in its color, as wide as
   * its parent. Level 2 draws a row of `─` without it
   *
   * @default false
   */
  hasRule?: boolean
}

/**
 * Title of a page or of a section, from `h1` to `h3`. 2 rows before it set the
 * section apart from the one above, 1 row after it ties it to its text. As the
 * first child of its container, it has no space before.
 *
 * @example
 * <Heading level={1} hasRule={true}>Button</Heading>
 * <Heading level={2} id="props">Props</Heading>
 */
const Heading: FC<HeadingProps> = ({
  level,
  hasRule = false,
  className,
  ...props
}) => {
  const Tag = `h${level}` as const

  return (
    <Tag
      className={cn(
        css["base"],
        css[`level-${level}`],
        hasRule && css["has-rule"],
        className
      )}
      {...props}
    />
  )
}

Heading.displayName = "ASD14Heading"

export { Heading }
export type { HeadingProps, HeadingLevel }
