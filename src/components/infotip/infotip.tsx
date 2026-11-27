import { Popover } from "@base-ui/react/popover"
import type { FC, ReactNode, Ref } from "react"

import css from "./infotip.module.css"
import { usePortalContainer } from "../../hooks/portal/hook.js"
import { useViewportColumnInset } from "../../hooks/viewport-column-inset/hook.js"
import { cn } from "../../utils/cn.js"

type InfotipProps = {
  /** The note in the popup, eg. a sentence with inline code */
  "children": ReactNode
  /** Names the button and the popup for screen readers, eg. "About xl" */
  "aria-label": string
  /** Classes of the button */
  "className"?: string
  /** The `i` button, eg. to focus it */
  "ref"?: Ref<HTMLButtonElement>
}

type NotePositionerProps = {
  /** The portal container, whose `--asd14-unit-column` sets the column */
  container: HTMLElement | null | undefined
  children: ReactNode
}

/**
 * Place the note under the button, its left edge on the button's, so it stays
 * on the grid. Near an edge of the viewport, Base UI shifts it onto a column.
 * It mounts only while the note is open, so a closed Infotip listens to no
 * resize.
 */
const NotePositioner: FC<NotePositionerProps> = ({ container, children }) => {
  const inset = useViewportColumnInset({ element: container })

  return (
    <Popover.Positioner align="start" sideOffset={0} collisionPadding={inset}>
      {children}
    </Popover.Positioner>
  )
}

/**
 * An `i` that opens a note. A hover opens it after 300ms, and so do a
 * click, a tap and Enter. Escape, or a press outside, closes it. The note sits
 * under the `i`, from its left edge, at most 40 columns wide.
 *
 * It is a Popover, not a tooltip: a touch screen shows no tooltip, and the
 * note is content the reader needs.
 *
 * @example
 * <Infotip aria-label="About xl">
 *   <code>xl</code> has <code>-up</code> only, because no breakpoint follows it.
 * </Infotip>
 */
const Infotip: FC<InfotipProps> = ({
  children,
  "aria-label": ariaLabel,
  className,
  ref,
}) => {
  const { container } = usePortalContainer()

  return (
    <Popover.Root>
      <Popover.Trigger
        openOnHover={true}
        ref={ref}
        className={cn(css["trigger"], className)}
        aria-label={ariaLabel}>
        i
      </Popover.Trigger>
      <Popover.Portal container={container}>
        <NotePositioner container={container}>
          <Popover.Popup className={css["popup"]} aria-label={ariaLabel}>
            {children}
          </Popover.Popup>
        </NotePositioner>
      </Popover.Portal>
    </Popover.Root>
  )
}

Infotip.displayName = "ASD14Infotip"

export { Infotip }
export type { InfotipProps }
