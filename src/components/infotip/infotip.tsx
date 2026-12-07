import { useState } from "react"
import type { FC, ReactNode, Ref } from "react"

import css from "./infotip.module.css"
import { cn } from "../../utils/cn.js"
import { Box } from "../box/box.js"
import { Popover } from "../popover/popover.js"

type InfotipProps = {
  /** The note in the popup, eg. a sentence with inline code */
  "children": ReactNode
  /** Names the button and the popup for screen readers, eg. "About xl" */
  "aria-label": string
  /** Classes on the button */
  "className"?: string
  /** The `i` button, eg. to focus it */
  "ref"?: Ref<HTMLButtonElement>
}

/**
 * An `i` that opens a note. A hover opens it after 300ms, and so do a
 * click, a tap and Enter. Escape, or a press outside, closes it. The note sits
 * under the `i`, from its left edge, at most 40 columns wide.
 *
 * It is a Popover, not a tooltip: a touch screen does not show a tooltip, and the
 * note is content the reader needs.
 *
 * @example
 * <Infotip aria-label="About xl">
 *   <code>xl</code> has <code>-up</code> only, because no breakpoint follows it.
 * </Infotip>
 *
 * @see {@link Tooltip} for a short label of an element
 */
const Infotip: FC<InfotipProps> = ({
  children,
  "aria-label": ariaLabel,
  className,
  ref,
}) => {
  // Open while the pointer, the focus or a click keeps it so: transient state
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Popover
      aria-label={ariaLabel}
      shouldOpenOnHover={true}
      isOpen={isOpen}
      onChange={setIsOpen}
      trigger={
        <button
          ref={ref}
          type="button"
          className={cn(css["trigger"], className)}
          aria-label={ariaLabel}>
          i
        </button>
      }>
      <Box titleVariant="legend" hasShadow={true} isScrollable={true}>
        {children}
      </Box>
    </Popover>
  )
}

Infotip.displayName = "ASD14Infotip"

export { Infotip }
export type { InfotipProps }
