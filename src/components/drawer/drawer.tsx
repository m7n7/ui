import { Drawer as BaseDrawer } from "@base-ui/react/drawer"
import type { FC, ReactNode } from "react"

import css from "./drawer.module.css"
import { DRAWER_LABELS } from "./labels.js"
import type { DrawerLabels } from "./labels.js"
import { usePortalContainer } from "../../hooks/portal/portal.js"
import { cn } from "../../utils/cn.js"
import { Box } from "../box/box.js"
import { Button } from "../button/button.js"

type DrawerSide = "left" | "right"

type DrawerProps = {
  /** The content of the drawer, under the title */
  children: ReactNode
  /** Classes on the popup */
  className?: string
  /** Names the drawer, in a block in its top line. Screen readers read it as the drawer's name */
  title: ReactNode
  /** Whether the drawer shows */
  isOpen: boolean
  /** Drawer calls it with `false` on Esc, a click outside or Close */
  onChange: (isOpen: boolean) => void
  /**
   * The element the drawer slides over, positioned, eg. `relative`. Without
   * it, the drawer slides over the viewport
   */
  container?: HTMLElement | null
  /**
   * The edge the drawer slides in from. Its shadow takes one column on its
   * other side, over the page or the `container`
   *
   * @default "right"
   */
  side?: DrawerSide
  /**
   * Whether the drawer traps the focus and blocks the page behind it. A
   * drawer that is not modal stays open on a click outside
   *
   * @default true
   */
  isModal?: boolean
  /**
   * The strings Drawer renders. Useful for i18n and screen readers. A key left
   * out uses its English default, from `DRAWER_LABELS`
   */
  labels?: Partial<DrawerLabels>
}

/**
 * A panel that slides in from an edge, full height, with its title in its top
 * line and a Close button. Base UI owns the keys, the focus and the ARIA.
 *
 * The panel is 40 columns wide, scrolls its content, and casts the shadow.
 *
 * @example
 * <Drawer title="Settings" isOpen={isOpen} onChange={setIsOpen}>
 *   <Switch>Smooth zoom</Switch>
 * </Drawer>
 *
 * @see {@link Dialog} for a window in the middle, eg. a question
 */
const Drawer: FC<DrawerProps> = ({
  children,
  className,
  title,
  isOpen,
  onChange,
  container,
  side = "right",
  isModal = true,
  labels,
}) => {
  const { close } = { ...DRAWER_LABELS, ...labels }
  // Portal into the nearest `PortalContainerProvider`, so the drawer inherits
  // the tokens around it
  const { container: portalContainer } = usePortalContainer()
  const isContained = container !== undefined && container !== null

  return (
    <BaseDrawer.Root
      open={isOpen}
      onOpenChange={nextIsOpen => {
        onChange(nextIsOpen)
      }}
      // In a `container`, the backdrop blocks the container and the focus
      // stays in the drawer. The page outside keeps its scroll
      modal={isModal && isContained ? "trap-focus" : isModal}
      disablePointerDismissal={!isModal}
      swipeDirection={side}>
      <BaseDrawer.Portal container={container ?? portalContainer}>
        {isModal ? (
          <BaseDrawer.Backdrop
            className={cn(css["backdrop"], isContained && css["is-contained"])}
          />
        ) : undefined}
        <BaseDrawer.Viewport
          className={cn(
            css["viewport"],
            css[`side-${side}`],
            isContained && css["is-contained"]
          )}>
          <BaseDrawer.Popup className={cn(css["base"], className)}>
            <Box
              className={cn(css["box"], "px-1")}
              isScrollable={true}
              hasShadow={true}
              title={
                <BaseDrawer.Title className={css["title"]}>
                  {title}
                </BaseDrawer.Title>
              }
              titleVariant="reverse"
              toolbar={
                <BaseDrawer.Close render={<Button variant="ghost" size="sm" />}>
                  {close}
                </BaseDrawer.Close>
              }>
              <BaseDrawer.Content className={css["content"]}>
                {children}
              </BaseDrawer.Content>
            </Box>
          </BaseDrawer.Popup>
        </BaseDrawer.Viewport>
      </BaseDrawer.Portal>
    </BaseDrawer.Root>
  )
}

Drawer.displayName = "ASD14Drawer"

export { Drawer }
export type { DrawerProps, DrawerSide }
