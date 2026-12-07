import type { FC, ReactNode } from "react"

import css from "./icon.module.css"
import { cn } from "../../../utils/cn.js"

type IconProps = {
  /** The `<path>` elements, drawn on a 16×16 grid */
  "children": ReactNode
  /** Names the icon for screen readers. Without it, screen readers skip the icon */
  "aria-label"?: string
  /** Classes on the root element, eg. a utility like `stack-2` */
  "className"?: string
}

/** The props of an Octicon component, `InfoIcon` and the like */
type OcticonProps = Omit<IconProps, "children">

/**
 * Draw `<path>` children as an inline SVG on the 16px grid, 2 columns wide and
 * 1 row high, in the color of the text around it.
 *
 * The Octicon components, eg. `CheckIcon`, use paths from @primer/octicons
 * 19.42.0, MIT, see ./OCTICONS-LICENSE.txt
 *
 * @example
 * <Icon aria-label="Saved"><path d="M2 8h12" /></Icon>
 */
const Icon: FC<IconProps> = ({
  children,
  "aria-label": ariaLabel,
  className,
}) => (
  <svg
    className={cn(css["base"], className)}
    viewBox="0 0 16 16"
    {...(ariaLabel === undefined
      ? { "aria-hidden": true }
      : { "role": "img", "aria-label": ariaLabel })}>
    {children}
  </svg>
)

Icon.displayName = "ASD14Icon"

export { Icon }
export type { IconProps, OcticonProps }
