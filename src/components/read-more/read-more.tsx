/* eslint-disable react/forbid-dom-props --
   The cut takes `maxLines`, known at render */

import { useLayoutEffect, useRef, useState } from "react"
import type { FC, ReactNode } from "react"

import { READ_MORE_LABELS } from "./labels.js"
import type { ReadMoreLabels } from "./labels.js"
import css from "./read-more.module.css"
import { useControlledState } from "../../hooks/controlled-state/controlled-state.js"
import { cn } from "../../utils/cn.js"
import { Button } from "../button/button.js"
import { Fade } from "../fade/fade.js"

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
   * Whether a Fade covers the last rows of the cut, with the toggle over it,
   * as CodeBlock's `maxLines` draws. Use it on content of blocks, eg. a list,
   * where the ellipsis of the last line would cut a block in two
   *
   * @default false
   */
  hasFade?: boolean
  /**
   * Whether the user can collapse the content again, once expanded
   *
   * @default true
   */
  isCollapsible?: boolean
  /**
   * Whether the content shows in full. Pass it with `onChange`. Leave the key
   * out, and ReadMore keeps its own state
   */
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
   * The strings ReadMore renders. Useful for i18n. A key left out uses its
   * English default, from `READ_MORE_LABELS`
   */
  labels?: Partial<ReadMoreLabels>
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
}

/**
 * Content cut at `maxLines` lines, with a "See more" toggle under it. The
 * toggle shows only when the content is longer than that. Once expanded, a
 * "See less" collapses it again, unless `isCollapsible` is `false`. With
 * `hasFade`, a Fade covers the last rows of the cut, and "See more" sits over
 * it.
 *
 * @example
 * <ReadMore maxLines={3}>
 *   <p>{summary}</p>
 * </ReadMore>
 */
const ReadMore: FC<ReadMoreProps> = props => {
  const {
    children,
    maxLines = 3,
    hasFade = false,
    isCollapsible = true,
    isExpanded,
    defaultIsExpanded = false,
    onChange,
    labels,
    className,
  } = props
  const { more, less } = { ...READ_MORE_LABELS, ...labels }
  const content = useRef<HTMLDivElement>(null)
  const [isShownInFull, setIsShownInFull] = useControlledState(isExpanded, {
    isControlled: "isExpanded" in props,
    defaultValue: defaultIsExpanded,
    onChange,
  })
  const [isLonger, setIsLonger] = useState(false)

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
    setIsShownInFull(previous => !previous)
  }

  const isCut = !isShownInFull
  const isFaded = hasFade && isCut && isLonger

  return (
    <div className={cn(css["base"], className)}>
      <div className={css["cut"]}>
        <div
          ref={content}
          className={cn(
            css["content"],
            isCut && (hasFade ? css["is-cut-by-height"] : css["is-cut"])
          )}
          style={
            isCut
              ? hasFade
                ? {
                    maxHeight: `calc(${String(maxLines)} * var(--asd14-unit-row))`,
                  }
                : { WebkitLineClamp: maxLines }
              : undefined
          }>
          {children}
        </div>
        {isFaded ? (
          <Fade>
            <Button variant="ghost" aria-expanded={false} onClick={toggle}>
              {more}
            </Button>
          </Fade>
        ) : undefined}
      </div>
      {isLonger && !isFaded && (!isShownInFull || isCollapsible) ? (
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
