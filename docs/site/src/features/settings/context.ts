import type { GridStyle } from "@asd14/ui"
import { createContext } from "react"

type Settings = {
  /** The style of the page grid and of each example's grid */
  gridStyle: GridStyle
  /** Whether the grid draws over the content */
  isGridShown: boolean
  /** Whether each keyboard layer draws its outline and name */
  areLayersShown: boolean
  isDialogOpen: boolean
}

type SettingsActions = {
  setGridStyle: (gridStyle: GridStyle) => void
  setIsGridShown: (isGridShown: boolean) => void
  setAreLayersShown: (areLayersShown: boolean) => void
  setIsDialogOpen: (isDialogOpen: boolean) => void
}

type SettingsContextValue = readonly [Settings, SettingsActions]

/**
 * The settings of the docs site and their actions. `undefined` outside
 * `SettingsProvider`, so `useSettings` can detect a missing provider
 */
const SettingsContext = createContext<SettingsContextValue | undefined>(
  undefined
)

export { SettingsContext }
export type { Settings, SettingsActions, SettingsContextValue }
