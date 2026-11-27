import {
  Button,
  FileDirectoryIcon,
  FileIcon,
  GearIcon,
  HomeIcon,
  LightBulbIcon,
  PeopleIcon,
  PersonIcon,
  ReportIcon,
  SearchIcon,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@asd14/ui"
import { useState } from "react"
import type { FC, ReactNode } from "react"

import css from "./index.module.css"

type MenuItem = {
  id: string
  label: string
  icon: ReactNode
}

type MenuGroup = {
  label: string
  items: MenuItem[]
}

const MENU_GROUPS: MenuGroup[] = [
  {
    label: "Workspace",
    items: [
      { id: "home", label: "Home", icon: <HomeIcon /> },
      { id: "files", label: "Files", icon: <FileDirectoryIcon /> },
      { id: "search", label: "Search", icon: <SearchIcon /> },
    ],
  },
  {
    label: "Model",
    items: [
      { id: "classes", label: "Classes", icon: <FileIcon /> },
      { id: "individuals", label: "Individuals", icon: <PersonIcon /> },
    ],
  },
  {
    label: "Team",
    items: [
      { id: "people", label: "People", icon: <PeopleIcon /> },
      { id: "reports", label: "Reports", icon: <ReportIcon /> },
    ],
  },
]

/**
 * A Sidebar in a box of fixed height, next to the page it would open. A click
 * on an item marks it active, and the page names it.
 *
 * @example
 * <AppSidebar />
 */
const AppSidebar: FC = () => {
  const [activeId, setActiveId] = useState("home")
  const activeItem = MENU_GROUPS.flatMap(group => group.items).find(
    item => item.id === activeId
  )

  return (
    <div className={css["layout"]}>
      <Sidebar className={css["sidebar"]} aria-label="Example">
        <SidebarHeader>
          <LightBulbIcon /> Ontology
        </SidebarHeader>
        <SidebarContent>
          {MENU_GROUPS.map(group => (
            <SidebarGroup key={group.label}>
              <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
              <SidebarMenu>
                {group.items.map(item => (
                  <SidebarMenuItem key={item.id}>
                    <SidebarMenuButton
                      isActive={item.id === activeId}
                      onClick={() => {
                        setActiveId(item.id)
                      }}>
                      {item.icon} {item.label}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          ))}
        </SidebarContent>
        <SidebarFooter>
          <Button variant="ghost">
            <GearIcon /> Settings
          </Button>
        </SidebarFooter>
      </Sidebar>
      <div className="flex-1 p-1">
        <p className="font-mono">{activeItem?.label}</p>
      </div>
    </div>
  )
}

export { AppSidebar }
