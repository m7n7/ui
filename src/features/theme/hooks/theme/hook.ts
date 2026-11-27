import { useContext } from "react"

import { ThemeContext } from "../../context.js"
import type { ThemeContextValue } from "../../context.js"

/**
 * Read and set the theme, the color scheme and the fonts, in the shape of
 * `useState`. `<ThemeProvider>` holds them and keeps them in localStorage.
 *
 * @throws {Error} Outside `<ThemeProvider>`
 *
 * @example
 * ```tsx
 * const DarkModeButton = () => {
 *   const [{ isDarkMode }, { setColorScheme }] = useTheme()
 *
 *   return (
 *     <Button onClick={() => setColorScheme(isDarkMode ? "light" : "dark")}>
 *       {isDarkMode ? "Light" : "Dark"}
 *     </Button>
 *   )
 * }
 * ```
 */
const useTheme = (): ThemeContextValue => {
  const context = useContext(ThemeContext)

  if (context === undefined) {
    throw new Error("useTheme needs <ThemeProvider> above it")
  }

  return context
}

export { useTheme }
