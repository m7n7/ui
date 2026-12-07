import type { FC, ReactNode } from "react"

import css from "./sidebar.module.css"
import { cn } from "../../utils/cn.js"
import { Button } from "../button/button.js"
import type { ButtonProps } from "../button/button.js"

/**
 * The props of `SidebarHeader`, `SidebarContent`, `SidebarFooter`,
 * `SidebarGroup`, `SidebarGroupLabel`, `SidebarMenu` and `SidebarMenuItem`
 */
type SidebarPartProps = {
  children: ReactNode
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
}

type SidebarProps = SidebarPartProps & {
  /** Name of the sidebar for screen readers, eg. "Main" */
  "aria-label"?: string
}

/**
 * Static side panel, always open. It fills the page height and stays in place
 * while the page scrolls.
 *
 * @example
 * <div className="flex">
 *   <Sidebar aria-label="Main">
 *     <SidebarHeader>ontology</SidebarHeader>
 *     <SidebarContent>
 *       <SidebarGroup>
 *         <SidebarGroupLabel>Model</SidebarGroupLabel>
 *         <SidebarMenu>
 *           <SidebarMenuItem>
 *             <SidebarMenuButton isActive>Classes</SidebarMenuButton>
 *           </SidebarMenuItem>
 *         </SidebarMenu>
 *       </SidebarGroup>
 *     </SidebarContent>
 *     <SidebarFooter>
 *       <Button variant="ghost">Settings</Button>
 *     </SidebarFooter>
 *   </Sidebar>
 *   <main className="flex-1">…</main>
 * </div>
 */
const Sidebar: FC<SidebarProps> = ({
  children,
  className,
  "aria-label": ariaLabel,
}) => (
  <aside className={cn(css["base"], className)} aria-label={ariaLabel}>
    {children}
  </aside>
)

Sidebar.displayName = "ASD14Sidebar"

/**
 * Top of the sidebar, eg. the app name.
 */
const SidebarHeader: FC<SidebarPartProps> = ({ children, className }) => (
  <div className={cn(css["header"], className)}>{children}</div>
)

SidebarHeader.displayName = "ASD14SidebarHeader"

/**
 * Middle of the sidebar, the navigation landmark. It scrolls when the groups
 * are taller than the page.
 */
const SidebarContent: FC<SidebarPartProps> = ({ children, className }) => (
  <nav className={cn(css["content"], className)}>{children}</nav>
)

SidebarContent.displayName = "ASD14SidebarContent"

/**
 * Bottom of the sidebar, eg. settings or the color scheme switch.
 */
const SidebarFooter: FC<SidebarPartProps> = ({ children, className }) => (
  <div className={cn(css["footer"], className)}>{children}</div>
)

SidebarFooter.displayName = "ASD14SidebarFooter"

/**
 * A labeled section of the sidebar content.
 */
const SidebarGroup: FC<SidebarPartProps> = ({ children, className }) => (
  <section className={cn(css["group"], className)}>{children}</section>
)

SidebarGroup.displayName = "ASD14SidebarGroup"

const SidebarGroupLabel: FC<SidebarPartProps> = ({ children, className }) => (
  <h2 className={cn(css["group-label"], className)}>{children}</h2>
)

SidebarGroupLabel.displayName = "ASD14SidebarGroupLabel"

const SidebarMenu: FC<SidebarPartProps> = ({ children, className }) => (
  <ul className={cn(css["menu"], className)}>{children}</ul>
)

SidebarMenu.displayName = "ASD14SidebarMenu"

const SidebarMenuItem: FC<SidebarPartProps> = ({ children, className }) => (
  <li className={cn(css["menu-item"], className)}>{children}</li>
)

SidebarMenuItem.displayName = "ASD14SidebarMenuItem"

type SidebarMenuButtonProps = Omit<ButtonProps, "variant" | "size"> & {
  /** Mark the item of the current page */
  isActive?: boolean
}

/**
 * One entry of a sidebar menu, a ghost `Button`. Pass `render` to draw a
 * link. Render it inside `SidebarMenu`, whose styles it extends.
 *
 * @example
 * <SidebarMenuButton isActive>Classes</SidebarMenuButton>
 * <SidebarMenuButton render={<a href="#properties" />}>
 *   Properties
 * </SidebarMenuButton>
 */
const SidebarMenuButton: FC<SidebarMenuButtonProps> = ({
  className,
  isActive = false,
  ...props
}) => (
  <Button
    className={cn(css["menu-button"], className)}
    variant="ghost"
    size="sm"
    aria-current={isActive ? "page" : undefined}
    {...props}
  />
)

SidebarMenuButton.displayName = "ASD14SidebarMenuButton"

export {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
}
export type { SidebarProps, SidebarPartProps, SidebarMenuButtonProps }
