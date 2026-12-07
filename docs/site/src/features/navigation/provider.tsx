import { CommandPalette, useKeyboard } from "@asd14/ui"
import type { PageMeta } from "@self/utils/page-meta.ts"
import { useMemo, useState } from "react"
import type { FC, ReactNode } from "react"
import { useNavigate } from "react-router"

import { NavigationContext } from "./context.ts"
import type { NavigationContextValue } from "./context.ts"
import { toPaletteItems } from "./utils/pages.ts"

type NavigationProviderProps = {
  /** The metadata of every page, by its route id */
  pages: Readonly<Record<string, PageMeta>>
  children: ReactNode
}

/**
 * Give the sidebar the pages of the docs site, and own the palette that
 * searches them. The app's root passes the pages, since it alone knows every
 * page. It renders the children, then the palette. `/`, or Ctrl+K and Cmd+K,
 * opens the palette, outside a text field. Selecting a page goes to it.
 *
 * @example
 * <NavigationProvider pages={PAGE_METAS}>
 *   <Outlet />
 * </NavigationProvider>
 */
const NavigationProvider: FC<NavigationProviderProps> = ({
  pages,
  children,
}) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const navigate = useNavigate()
  const metas = useMemo(() => Object.values(pages), [pages])
  const items = useMemo(() => toPaletteItems(metas), [metas])

  // `/`, or Cmd+K on a Mac and Ctrl+K elsewhere, as on GitHub. `?` and F1 open the settings
  useKeyboard({
    "/,$mod+k": {
      label: "Search",
      run: () => {
        setIsSearchOpen(true)
      },
    },
  })

  const navigation = useMemo<NavigationContextValue>(
    () => [{ pages: metas, isSearchOpen }, { setIsSearchOpen }],
    [metas, isSearchOpen]
  )

  return (
    <NavigationContext value={navigation}>
      {children}
      <CommandPalette
        aria-label="Pages"
        items={items}
        isOpen={isSearchOpen}
        onChange={setIsSearchOpen}
        onSelect={path => {
          void navigate(path)
        }}
        placeholder="Search pages"
      />
    </NavigationContext>
  )
}

export { NavigationProvider }
export type { NavigationProviderProps }
