/* eslint-disable react/forbid-dom-props --
   The id links the title to the box */

import {
  Children,
  Fragment,
  createContext,
  isValidElement,
  useContext,
  useId,
} from "react"
import type { FC, ReactNode } from "react"

import css from "./box.module.css"
import { cn } from "../../utils/cn.js"
import type { Tone } from "../types.js"

type BoxTitleVariant =
  | "bar"
  | "legend"
  | "legend-center"
  | "legend-reverse"
  | "tab"
  | "reverse"
  | "rule"

/** The title styles that draw a frame, through the middle of the cells */
const FRAMED_VARIANTS: ReadonlySet<BoxTitleVariant> = new Set([
  "legend",
  "legend-center",
  "legend-reverse",
  "tab",
])

/**
 * Whether a Box above draws its border. Only the outermost border draws, so a
 * Box inside it shows by its background
 */
const IsInFrameContext = createContext(false)

/**
 * Classes for Box's inner parts, so the component that renders the Box can
 * style them. Its rules go in the `asd14.children` layer, see decisions/12
 */
type BoxClassNames = {
  /** The top row, with the title and the toolbar */
  header?: string
  /** The title, in the top row */
  title?: string
  /** The toolbar, at the end of the top row */
  toolbar?: string
  /** The content, under the top row */
  body?: string
  /** The bottom row, with the footer items */
  footer?: string
}

type BoxProps = {
  children: ReactNode
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
  /** Classes for the inner parts, eg. `{ title: css["box-title"] }` */
  classNames?: BoxClassNames
  /**
   * Names the box, eg. "Variants", or a Tag and a file name. Screen readers
   * read it as the box's name
   */
  title?: ReactNode
  /**
   * How the title row shows the title:
   *
   * - `bar`: the title row gets its own background
   * - `legend`: the title sits in the top line, between brackets
   * - `legend-center`: the title sits in the middle of the top line
   * - `legend-reverse`: the title sits in the top line, in a block of the
   *   border's color, in the background's color
   * - `tab`: the title sits in a tab above the box
   * - `reverse`: the title alone, with its text and background colors swapped
   * - `rule`: a rule under the title row
   *
   * `legend`, `legend-center`, `legend-reverse` and `tab` draw the border on the
   * pixels of Cell Lines' box glyphs, so it meets a box drawn in `┌─┐` glyphs.
   * `bar`, `reverse` and `rule` do not draw a border: its line would sit on the edge
   * of a cell the content shares. The background marks the box
   *
   * @default "bar"
   */
  titleVariant?: BoxTitleVariant
  /**
   * Actions on the right of the title row, one row high, eg. a Copy button
   * or a "Grid" checkbox
   */
  toolbar?: ReactNode
  /**
   * Items at the end of the bottom line, eg. links. Each child, or each child
   * of a Fragment, is one item. With a border, an item sits between `┤` and
   * `├`, in the line's row, and the line runs between the items. Without
   * one, the items sit in the last row, with no glyphs
   *
   * @example
   * <Box
   *   title="Sign in"
   *   titleVariant="legend"
   *   footer={
   *     <>
   *       <a href="/reset">Forgot password?</a>
   *       <a href="/register">Create an account</a>
   *     </>
   *   }>
   *   <form>…</form>
   * </Box>
   */
  footer?: ReactNode
  /**
   * Whether the box draws its border, with `legend`, `legend-center`,
   * `legend-reverse` and `tab`. A Box inside a Box with a border does not draw one,
   * and shows by its background
   *
   * @default true
   */
  hasBorder?: boolean
  /**
   * Whether the box casts the shadow
   *
   * @default false
   */
  hasShadow?: boolean
  /**
   * Whether the body scrolls when the box gets less height than its content,
   * eg. in a Popover. The title row and the footer stay
   *
   * @default false
   */
  isScrollable?: boolean
  /**
   * The role color of the frame and of a `reverse` or `legend-reverse` title,
   * eg. `"error"`. Without it, they take the line color
   */
  tone?: Tone
  /**
   * The role of a box with a title, eg. `note` for a Callout beside the text
   * it is about
   *
   * @default "group"
   */
  role?: "group" | "note"
}

/**
 * Box with a background, a title row and one cell of padding around its content.
 * CodeBlock, GridBox and Disclosure render one. With no title and no
 * toolbar, it has no title row. With no children, it has no body. Content
 * never shares a cell with a line: a border draws through the middle of its
 * own cells, and only the outermost Box draws one.
 *
 * @example
 * <Box
 *   title="save.tsx"
 *   titleVariant="legend"
 *   toolbar={<Button variant="ghost" size="inline">Copy</Button>}>
 *   <Button>Save</Button>
 * </Box>
 */
const Box: FC<BoxProps> = ({
  children,
  className,
  classNames,
  title,
  titleVariant = "bar",
  toolbar,
  footer,
  hasBorder = true,
  hasShadow = false,
  isScrollable = false,
  tone,
  role = "group",
}) => {
  const titleId = useId()
  const isInFrame = useContext(IsInFrameContext)
  const hasFrame = hasBorder && FRAMED_VARIANTS.has(titleVariant) && !isInFrame
  const hasTitle = Boolean(title)
  const hasToolbar = Boolean(toolbar)
  // A Fragment groups the items without the keys an array needs
  const footerItems =
    isValidElement<{ children?: ReactNode }>(footer) && footer.type === Fragment
      ? footer.props.children
      : footer
  // The frame is the element with the fill, the border and the shadow. Under
  // a tab, it is the body, so the shadow starts below the tab
  const isTab = titleVariant === "tab"
  const frameClassName = cn(css["frame"], hasShadow && "shadow")

  return (
    <div
      className={cn(
        css["base"],
        css[`variant-${titleVariant}`],
        hasFrame && css["has-border"],
        isScrollable && css["is-scrollable"],
        !isTab && frameClassName,
        tone !== undefined && `tone-${tone}`,
        className
      )}
      role={hasTitle ? role : undefined}
      aria-labelledby={hasTitle ? titleId : undefined}>
      {(hasTitle || hasToolbar) && (
        <div className={cn(css["header"], classNames?.header)}>
          {hasTitle && (
            <div className={cn(css["title"], classNames?.title)} id={titleId}>
              {title}
            </div>
          )}
          {hasToolbar && (
            <div className={cn(css["toolbar"], classNames?.toolbar)}>
              {toolbar}
            </div>
          )}
        </div>
      )}
      <div
        className={cn(css["body"], isTab && frameClassName, classNames?.body)}>
        <IsInFrameContext value={isInFrame || hasFrame}>
          {/* The body's padding holds the frame, so an element inside it
              scrolls: the content and the scrollbar stay inside the line */}
          {isScrollable ? (
            <div className={css["scroll"]}>{children}</div>
          ) : (
            children
          )}
        </IsInFrameContext>
      </div>
      {Boolean(footer) && (
        <div className={cn(css["footer"], classNames?.footer)}>
          {/* Children.map passes a `false`, `null` or `undefined` child as
              `null`, and skips what the callback maps to `undefined` */}
          {Children.map(footerItems, item =>
            item === null ? undefined : (
              <div className={css["footer-item"]}>{item}</div>
            )
          )}
        </div>
      )}
    </div>
  )
}

Box.displayName = "ASD14Box"

export { Box }
export type { BoxClassNames, BoxProps, BoxTitleVariant }
