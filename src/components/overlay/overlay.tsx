import type { FC, ReactNode } from "react"

import css from "./overlay.module.css"
import { cn } from "../../utils/cn.js"

/** Where an Overlay puts its children: a corner, an edge or the center */
type OverlayPlacement =
  | "top-left"
  | "top"
  | "top-right"
  | "left"
  | "center"
  | "right"
  | "bottom-left"
  | "bottom"
  | "bottom-right"

type OverlayProps = {
  /** The content, which brings its look, eg. a Box with a shadow */
  children: ReactNode
  /**
   * Where the overlay puts its children, one column of them
   *
   * @default "top-left"
   */
  placement?: OverlayPlacement
  /**
   * Whether the children take the pointer: a click, a drag and a wheel on a
   * child. The rest of the overlay always passes the pointer through
   *
   * @default false
   */
  isInteractive?: boolean
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
}

/**
 * A layer over its positioned parent that the pointer passes through, with its
 * children at a placement, eg. the numbers over a scene. It has no look of its
 * own: the content brings it. It keeps 1 column and 1 row from the edges, as
 * `--asd14-overlay-inset-x` and `--asd14-overlay-inset-y`.
 *
 * @example
 * <div className="relative">
 *   <Scene />
 *   <Overlay placement="top-right">
 *     <Box title="Debug" titleVariant="legend" hasShadow={true}>
 *       <code>angle 45°</code>
 *     </Box>
 *   </Overlay>
 * </div>
 *
 * @see {@link Popover} for content the reader opens
 */
const Overlay: FC<OverlayProps> = ({
  children,
  placement = "top-left",
  isInteractive = false,
  className,
}) => (
  <div
    className={cn(
      css["base"],
      css[`placement-${placement}`],
      isInteractive && css["interactive"],
      className
    )}>
    <div className={css["content"]}>{children}</div>
  </div>
)

Overlay.displayName = "ASD14Overlay"

export { Overlay }
export type { OverlayPlacement, OverlayProps }
