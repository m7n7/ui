/* eslint-disable react/boolean-prop-naming --
   `disabled` is the native name */

import { Toolbar as BaseToolbar } from "@base-ui/react/toolbar"
import type { FC, ReactNode } from "react"

import css from "./toolbar.module.css"
import { cn } from "../../utils/cn.js"
import { Tooltip } from "../tooltip/tooltip.js"

type ToolbarSize = "sm" | "md" | "lg"

type ToolbarProps = {
  /** The `ToolbarButton`s, and `ToolbarSeparator`s between groups */
  "children": ReactNode
  /** Names the toolbar for screen readers, eg. "Scene" */
  "aria-label": string
  /**
   * The height, as Button's sizes: `sm` 1 row, `md` 2 rows, `lg` 3 rows
   * with buttons 6 columns wide
   *
   * @default "md"
   */
  "size"?: ToolbarSize
  /** Classes on the root element, eg. a utility like `stack-2` */
  "className"?: string
}

/**
 * A row of icon buttons in a round-cornered frame. The arrow keys move between
 * the buttons, and Tab leaves the row. Base UI owns the keys, the focus and the
 * ARIA.
 *
 * @example
 * <Toolbar aria-label="Scene" size="sm">
 *   <ToolbarButton aria-label="Home" shortcut="0" onClick={goHome}>
 *     <HomeIcon />
 *   </ToolbarButton>
 * </Toolbar>
 *
 * @see {@link SegmentedControl} to pick one of a few options, each with its text
 */
const Toolbar: FC<ToolbarProps> = ({
  children,
  "aria-label": ariaLabel,
  size = "md",
  className,
}) => (
  <BaseToolbar.Root
    className={cn(css["base"], css[`size-${size}`], className)}
    aria-label={ariaLabel}>
    {children}
  </BaseToolbar.Root>
)

Toolbar.displayName = "ASD14Toolbar"

type ToolbarButtonProps = {
  /** The icon */
  "children": ReactNode
  /** Names the button for screen readers, and in its tooltip, eg. "Home" */
  "aria-label": string
  /** The key that does the same, in the tooltip, eg. `0` */
  "shortcut"?: string
  /**
   * Whether the button is pressed, eg. the mode in use. Leave it out for a
   * button that only acts
   */
  "isPressed"?: boolean
  /**
   * Whether the user cannot press it. Its icon takes the muted color
   *
   * @default false
   */
  "disabled"?: boolean
  /** ToolbarButton calls it when the user presses it */
  "onClick"?: () => void
  /** Classes on the root element, eg. a utility like `stack-2` */
  "className"?: string
}

/**
 * An icon button of a `Toolbar`, as high as its toolbar, with a tooltip of
 * its name and its key. A pressed one takes the accent fill.
 *
 * @example
 * <ToolbarButton aria-label="Edit" shortcut="e" isPressed={mode === "edit"}>
 *   <PencilIcon />
 * </ToolbarButton>
 */
const ToolbarButton: FC<ToolbarButtonProps> = ({
  children,
  "aria-label": ariaLabel,
  shortcut,
  isPressed,
  disabled,
  onClick,
  className,
}) => (
  <Tooltip content={ariaLabel} shortcut={shortcut}>
    <BaseToolbar.Button
      className={cn(css["button"], className)}
      aria-label={ariaLabel}
      aria-pressed={isPressed}
      aria-keyshortcuts={shortcut}
      disabled={disabled}
      onClick={onClick}>
      {children}
    </BaseToolbar.Button>
  </Tooltip>
)

ToolbarButton.displayName = "ASD14ToolbarButton"

/** A line between two groups of a `Toolbar`, 1 column wide */
const ToolbarSeparator: FC<{ className?: string }> = ({ className }) => (
  <BaseToolbar.Separator className={cn(css["separator"], className)} />
)

ToolbarSeparator.displayName = "ASD14ToolbarSeparator"

export { Toolbar, ToolbarButton, ToolbarSeparator }
export type { ToolbarButtonProps, ToolbarProps, ToolbarSize }
