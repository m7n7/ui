import { useContext } from "react"

import { SettingsContext } from "./context.ts"
import type { SettingsContextValue } from "./context.ts"

/**
 * Read the settings of the docs site and their actions, in the shape of
 * `useState`.
 *
 * @throws {Error} Outside `SettingsProvider`
 *
 * @example
 * const [{ gridStyle }, { setIsDialogOpen }] = useSettings()
 */
const useSettings = (): SettingsContextValue => {
  const context = useContext(SettingsContext)

  if (context === undefined) {
    throw new Error("useSettings needs SettingsProvider above it")
  }

  return context
}

export { useSettings }
