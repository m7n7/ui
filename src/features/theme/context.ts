import { createContext } from "react"

import type { ColorScheme } from "./utils/color-schemes.js"
import type { CodeFont, ProseFont } from "./utils/fonts.js"
import type { ThemeName } from "./utils/themes.js"

type ThemeState = {
  /** The palette and the semantic tokens */
  theme: ThemeName
  /** The user's choice */
  colorScheme: ColorScheme
  /** The scheme in use: the choice, or the system's when it is "system" */
  isDarkMode: boolean
  /** The font of the code and the whole UI */
  codeFont: CodeFont
  /** The font of the prose. `undefined` is the code font */
  bodyFont: ProseFont | undefined
  /** The font of h1 to h6 and of `Heading`. `undefined` is the code font */
  headingFont: ProseFont | undefined
}

type ThemeActions = {
  setTheme: (theme: ThemeName) => void
  setColorScheme: (colorScheme: ColorScheme) => void
  setCodeFont: (codeFont: CodeFont) => void
  setBodyFont: (bodyFont: ProseFont | undefined) => void
  setHeadingFont: (headingFont: ProseFont | undefined) => void
}

type ThemeContextValue = readonly [ThemeState, ThemeActions]

/**
 * The state of the nearest `<ThemeProvider>`. `undefined` outside one, so
 * `useTheme` can tell
 */
const ThemeContext = createContext<ThemeContextValue | undefined>(undefined)

export { ThemeContext }
export type { ThemeActions, ThemeContextValue, ThemeState }
