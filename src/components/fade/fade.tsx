import type { FC, ReactNode } from "react"

import css from "./fade.module.css"
import { cn } from "../../utils/cn.js"
import type { Tone } from "../types.js"

type FadeProps = {
  /** What sits over the rows, at the bottom center, eg. a ghost Button */
  children?: ReactNode
  /**
   * The role color the fade starts from, at the bottom row. Without it, the
   * fade starts from `--asd14-fade-bg`, which a parent sets to its own fill,
   * else from the page's
   */
  tone?: Tone
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
}

/**
 * Five rows over the bottom of a parent that fade its content out: the bottom
 * row takes the whole fill, and each row up 20% less. The children sit over
 * the rows, at the bottom center, eg. a Button that shows the rest.
 *
 * The parent places it: give the parent `position: relative`. The faded rows
 * pass the pointer through, so a select still reaches the content under them.
 *
 * @example
 * <div className="relative">
 *   {longContent}
 *   <Fade>
 *     <Button variant="ghost">Expand 38 more lines</Button>
 *   </Fade>
 * </div>
 *
 * @see {@link CodeBlock} for code cut at `maxLines`, under a Fade
 */
const Fade: FC<FadeProps> = ({ children, tone, className }) => (
  <div
    className={cn(
      css["base"],
      tone !== undefined && `tone-${tone}`,
      className
    )}>
    <div className={css["row"]} />
    <div className={css["row"]} />
    <div className={css["row"]} />
    <div className={css["row"]} />
    <div className={css["row"]} />
    <div className={css["content"]}>{children}</div>
  </div>
)

Fade.displayName = "ASD14Fade"

export { Fade }
export type { FadeProps }
