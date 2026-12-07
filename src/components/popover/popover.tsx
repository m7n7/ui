import { Popover as BasePopover } from "@base-ui/react/popover"
import { useRef } from "react"
import type { FC, ReactElement, ReactNode } from "react"

import css from "./popover.module.css"
import { usePopupPosition } from "../../hooks/popup-position.js"
import { usePortalContainer } from "../../hooks/portal/portal.js"
import { cn } from "../../utils/cn.js"
import { Button } from "../button/button.js"

/** A Tab stop is never a negative tabindex, nor inside an inert element */
const NOT_SKIPPED = ':not([tabindex^="-"]):not([inert]):not([inert] *)'

/**
 * The elements a user reaches with Tab, as the `tabbable` package and the
 * HTML spec list them. A selector cannot see whether one is rendered
 */
const TABBABLE_SELECTOR = [
  "a[href]",
  "area[href]",
  "button:not([disabled])",
  'input:not([disabled]):not([type="hidden"])',
  "select:not([disabled])",
  "textarea:not([disabled])",
  "iframe",
  "audio[controls]",
  "video[controls]",
  "details > summary:first-of-type",
  '[contenteditable]:not([contenteditable="false"])',
  "[tabindex]",
]
  .map(part => part + NOT_SKIPPED)
  .join(",")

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
  /** Classes on the popup, not on the trigger */
  "className"?: string
  /** Whether the popup shows. Pass it with `onChange`, eg. to close it from inside */
  // eslint-disable-next-line react/boolean-prop-naming -- the rule cannot read a quoted key
  "isOpen"?: boolean
  /** Popover calls it with the new state when the popup opens or closes */
  "onChange"?: (isOpen: boolean) => void
}

type PopupPositionerProps = {
  /** The portal container, whose `--asd14-unit-column` sets the column */
  container: HTMLElement | null | undefined
  children: ReactNode
}

/**
 * Place the popup under the trigger, on the grid. It mounts only while the
 * popover is open, so a closed Popover does not listen to a resize.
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
 *
 * @see {@link Tooltip} for a short label of an element
 */
const Popover: FC<PopoverProps> = ({
  trigger,
  children,
  "aria-label": ariaLabel,
  shouldOpenOnHover = false,
  className,
  isOpen,
  onChange,
}) => {
  const { container } = usePortalContainer()
  const popupRef = useRef<HTMLDivElement>(null)
  // Base UI adds a button's keys and role to a trigger that is no button
  const isButton = trigger.type === "button" || trigger.type === Button

  return (
    <BasePopover.Root
      open={isOpen}
      onOpenChange={nextIsOpen => {
        onChange?.(nextIsOpen)
      }}>
      <BasePopover.Trigger
        render={trigger}
        nativeButton={isButton}
        openOnHover={shouldOpenOnHover}
      />
      <BasePopover.Portal container={container}>
        <PopupPositioner container={container}>
          <BasePopover.Popup
            ref={popupRef}
            className={cn(css["popup"], className)}
            aria-label={ariaLabel}
            // Focus the first Tab stop, else the popup, without scrolling: in
            // its first frame the popup is not placed yet, and a scroll there
            // would jump the page. Placed, it fits the window anyway. A touch
            // keeps Base UI's default, the popup, so no keyboard opens
            initialFocus={openType => {
              if (openType === "touch") {
                return true
              }

              const popup = popupRef.current
              const target =
                popup?.querySelector<HTMLElement>(TABBABLE_SELECTOR) ?? popup

              target?.focus({ preventScroll: true })

              return false
            }}>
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
