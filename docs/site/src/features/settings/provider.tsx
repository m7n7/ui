import { useKeyboard } from "@asd14/ui"
import { useMemo, useState } from "react"
import type { FC, ReactNode } from "react"

import { SettingsContext } from "./context.ts"
import type { SettingsContextValue } from "./context.ts"
import { useAreLayersShown } from "./hooks/use-are-layers-shown/index.ts"
import { useGridStyle } from "./hooks/use-grid-style/index.ts"
import { useIsGridShown } from "./hooks/use-is-grid-shown/index.ts"
import { SettingsDialog } from "./ui/dialog/index.tsx"

type SettingsProviderProps = {
  children: ReactNode
}

/**
 * Own the settings of the docs site: the grid style, whether the grid draws over
 * the content, whether the keyboard layers draw their outlines, and the
 * Settings dialog. `ThemeProvider` holds the theme, the
 * color scheme and the fonts. It renders the children, then the dialog.
 * `GridOverlay` draws the grid over the content. `?` or F1 opens the dialog.
 *
 * @example
 * <SettingsProvider>
 *   <Outlet />
 * </SettingsProvider>
 */
const SettingsProvider: FC<SettingsProviderProps> = ({ children }) => {
  const [gridStyle, setGridStyle] = useGridStyle()
  const [isGridShown, setIsGridShown] = useIsGridShown()
  const [areLayersShown, setAreLayersShown] = useAreLayersShown()
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  useKeyboard({
    "?,F1": {
      label: "Settings",
      run: () => {
        setIsDialogOpen(true)
      },
    },
  })

  const settings = useMemo<SettingsContextValue>(
    () => [
      { gridStyle, isGridShown, areLayersShown, isDialogOpen },
      {
        setGridStyle,
        setIsGridShown,
        setAreLayersShown,
        setIsDialogOpen,
      },
    ],
    [
      gridStyle,
      isGridShown,
      areLayersShown,
      isDialogOpen,
      setGridStyle,
      setIsGridShown,
      setAreLayersShown,
    ]
  )

  return (
    <SettingsContext value={settings}>
      {children}
      <SettingsDialog />
    </SettingsContext>
  )
}

export { SettingsProvider }
export type { SettingsProviderProps }
