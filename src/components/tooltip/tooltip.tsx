import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip"
import type { FC, ReactElement, ReactNode } from "react"

import css from "./tooltip.module.css"
import { usePopupPosition } from "../../hooks/popup-position.js"
import { usePortalContainer } from "../../hooks/portal/portal.js"

type TooltipSide = "top" | "bottom"

type TooltipProps = {
  /** The element the tooltip names, eg. an icon button */
  children: ReactElement
  /** The short text, eg. "Home" */
  content: ReactNode
  /** The key that does the same, shown before the text, eg. `0` */
  shortcut?: string
  /**
   * Which side of the element it shows on
   *
   * @default "top"
   */
  side?: TooltipSide
}

type TooltipPositionerProps = {
  container: HTMLElement | null | undefined
  side: TooltipSide
  children: ReactNode
}

/**
 * Place the popup on the grid, from the element's start. It mounts only while
 * the tooltip shows, so a hidden Tooltip does not listen to a resize.
 */
const TooltipPositioner: FC<TooltipPositionerProps> = ({
  container,
  side,
  children,
}) => (
  <BaseTooltip.Positioner side={side} {...usePopupPosition(container)}>
    {children}
  </BaseTooltip.Positioner>
)

/**
 * A short label over an element, shown after 300ms of hover and at once on
 * focus: one row, in reverse video. Base UI owns the timing and the ARIA.
 *
 * A touch screen does not show a tooltip, so name the element with `aria-label` too,
 * and keep content the reader needs in a `Popover`.
 *
 * @example
 * <Tooltip content="Home" shortcut="0">
 *   <Button variant="ghost" size="icon" aria-label="Home">
 *     <HomeIcon />
 *   </Button>
 * </Tooltip>
 *
 * @see {@link Infotip} for a note the reader needs, which a touch screen shows too
 * @see {@link Toolbar} for a row of icon buttons, each with its tooltip
 */
const Tooltip: FC<TooltipProps> = ({
  children,
  content,
  shortcut,
  side = "top",
}) => {
  // Portal into the nearest `PortalContainerProvider`, so the popup inherits
  // the tokens around it
  const { container } = usePortalContainer()

  return (
    <BaseTooltip.Root>
      <BaseTooltip.Trigger render={children} delay={300} />
      <BaseTooltip.Portal container={container}>
        <TooltipPositioner container={container} side={side}>
          <BaseTooltip.Popup className={css["popup"]}>
            {shortcut === undefined ? undefined : <kbd>{shortcut}</kbd>}
            {content}
          </BaseTooltip.Popup>
        </TooltipPositioner>
      </BaseTooltip.Portal>
    </BaseTooltip.Root>
  )
}

Tooltip.displayName = "ASD14Tooltip"

export { Tooltip }
export type { TooltipProps }
