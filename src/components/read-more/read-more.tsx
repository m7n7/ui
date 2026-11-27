/* eslint-disable react/forbid-dom-props --
   The line clamp takes `maxLines`, known at render */

import { useLayoutEffect, useRef, useState } from "react"
import type { FC, ReactNode } from "react"

import { READ_MORE_LABELS } from "./labels.js"
import type { ReadMoreLabels } from "./labels.js"
import css from "./read-more.module.css"
import { cn } from "../../utils/cn.js"
import { Button } from "../button/button.js"

type ReadMoreProps = {
  /** The content to cut, eg. a paragraph */
  children: ReactNode
  /**
   * The lines the content shows until the user expands it
   *
   * @default 3
   */
  maxLines?: number
  /**
   * Whether the user can collapse the content again, once expanded
   *
   * @default true
   */
  isCollapsible?: boolean
  /** Whether the content shows in full. Pass it with `onChange` */
  isExpanded?: boolean
  /**
   * Whether the content shows in full at first, when ReadMore keeps its own
   * state
   *
   * @default false
   */
  defaultIsExpanded?: boolean
  /** ReadMore calls it with the new state when the user expands or collapses */
  onChange?: (isExpanded: boolean) => void
  /**
   * The strings ReadMore writes on its own, eg. in the language of the page.
   * Each one left out keeps its default, from `READ_MORE_LABELS`
   */
  labels?: Partial<ReadMoreLabels>
  className?: string
}

/**
 * Content cut at `maxLines` lines, with a "See more" toggle under it. The
 * toggle shows only when the content is longer than that. Once expanded, a
 * "See less" collapses it again, unless `isCollapsible` is `false`.
 *
 * @example
 * <ReadMore maxLines={3}>
 *   <p>{summary}</p>
 * </ReadMore>
 */
const ReadMore: FC<ReadMoreProps> = ({
  children,
  maxLines = 3,
  isCollapsible = true,
  isExpanded,
  defaultIsExpanded = false,
  onChange,
  labels,
  className,
}) => {
  const { more, less } = { ...READ_MORE_LABELS, ...labels }
  const content = useRef<HTMLDivElement>(null)
  const [isOwnExpanded, setIsOwnExpanded] = useState(defaultIsExpanded)
  const [isLonger, setIsLonger] = useState(false)
  const isShownInFull = isExpanded ?? isOwnExpanded

  // The content is longer than `maxLines` when the clamp hides some of it.
  // A new width changes the lines, so the check runs again on a resize
  useLayoutEffect(() => {
    const element = content.current

    if (!element || isShownInFull) {
      return
    }

    const measure = () => {
      setIsLonger(element.scrollHeight > element.clientHeight)
    }
    const observer = new ResizeObserver(measure)

    measure()
    observer.observe(element)

    return () => {
      observer.disconnect()
    }
  }, [isShownInFull, children, maxLines])

  const toggle = () => {
    const willShowInFull = !isShownInFull

    if (isExpanded === undefined) {
      setIsOwnExpanded(willShowInFull)
    }

    onChange?.(willShowInFull)
  }

  return (
    <div className={cn(css["base"], className)}>
      <div
        ref={content}
        className={cn(css["content"], !isShownInFull && css["is-cut"])}
        style={isShownInFull ? undefined : { WebkitLineClamp: maxLines }}>
        {children}
      </div>
      {isLonger && (!isShownInFull || isCollapsible) ? (
        <Button
          variant="link"
          size="inline"
          aria-expanded={isShownInFull}
          onClick={toggle}>
          {isShownInFull ? less : more}
        </Button>
      ) : undefined}
    </div>
  )
}

ReadMore.displayName = "ASD14ReadMore"

export { ReadMore }
export type { ReadMoreProps }
