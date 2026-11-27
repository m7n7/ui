import { Popover as BasePopover } from "@base-ui/react/popover"
import type { FC, ReactElement, ReactNode } from "react"

import css from "./popover.module.css"
import { usePopupPosition } from "./use-popup-position.js"
import { usePortalContainer } from "../../hooks/portal/portal.js"
import { cn } from "../../utils/cn.js"
import { Button } from "../button/button.js"

type PopoverProps = {
  /** The element that opens the popover, eg. a word or a `Button` */
  "trigger": ReactElement
  /**
   * The content of the popup, which brings its look, eg. a Box with a shadow.
   * The popup only places it and caps its size
   */
  "children": ReactNode
  /** Names the popup for screen readers */
  "aria-label": string
  /**
   * Whether a hover opens it, after 300ms. A click, a tap and Enter open it
   * either way
   *
   * @default false
   */
  // eslint-disable-next-line react/boolean-prop-naming -- the rule cannot read a quoted key
  "shouldOpenOnHover"?: boolean
  /** Classes of the popup */
  "className"?: string
}

type PopupPositionerProps = {
  /** The portal container, whose `--asd14-unit-column` sets the column */
  container: HTMLElement | null | undefined
  children: ReactNode
}

/**
 * Place the popup under the trigger, on the grid. It mounts only while the
 * popover is open, so a closed Popover listens to no resize.
 */
const PopupPositioner: FC<PopupPositionerProps> = ({ container, children }) => (
  <BasePopover.Positioner {...usePopupPosition(container)}>
    {children}
  </BasePopover.Positioner>
)

/**
 * A popup next to a trigger, eg. the definition of a word. It has no look of
 * its own: the content brings it, usually a Box with a shadow. It opens on a
 * click, a tap and Enter, and on hover with `shouldOpenOnHover`. Escape, or a press
 * outside, closes it. Base UI mounts the content only while it is open, so a
 * definition the content loads, loads on the first open.
 *
 * @example
 * <Popover
 *   trigger={<span className="underline-dotted">ontology</span>}
 *   aria-label="Ontology"
 *   shouldOpenOnHover={true}>
 *   <Box title="Ontology" titleVariant="legend" hasShadow={true}>
 *     <WikipediaSummary title="Ontology" />
 *   </Box>
 * </Popover>
 */
const Popover: FC<PopoverProps> = ({
  trigger,
  children,
  "aria-label": ariaLabel,
  shouldOpenOnHover = false,
  className,
}) => {
  const { container } = usePortalContainer()
  // Base UI adds a button's keys and role to a trigger that is no button
  const isButton = trigger.type === "button" || trigger.type === Button

  return (
    <BasePopover.Root>
      <BasePopover.Trigger
        render={trigger}
        nativeButton={isButton}
        openOnHover={shouldOpenOnHover}
      />
      <BasePopover.Portal container={container}>
        <PopupPositioner container={container}>
          <BasePopover.Popup
            className={cn(css["popup"], className)}
            aria-label={ariaLabel}>
            {children}
          </BasePopover.Popup>
        </PopupPositioner>
      </BasePopover.Portal>
    </BasePopover.Root>
  )
}

Popover.displayName = "ASD14Popover"

export { Popover }
export type { PopoverProps }
