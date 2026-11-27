import { createContext } from "react"

import type { ColorScheme } from "./utils/color-schemes.js"
import type { AvailableFont, CodeFont, ProseFont } from "./utils/fonts.js"
import type { AvailableTheme, ThemeName } from "./utils/themes.js"

type ThemeState = {
  /** The palette and the semantic tokens */
  theme: ThemeName
  /** The themes the provider offers, in order, eg. for a picker */
  availableThemes: readonly AvailableTheme[]
  /** The user's choice */
  colorScheme: ColorScheme
  /** The color schemes a user can pick, in order */
  availableColorSchemes: readonly ColorScheme[]
  /** The scheme in use: the choice, or the system's when it is "system" */
  isDarkMode: boolean
  /** The font of the code and the whole UI */
  codeFont: CodeFont
  /** The code fonts the provider offers, in order */
  availableCodeFonts: readonly AvailableFont<CodeFont>[]
  /** The font of the prose. `undefined` is the code font */
  bodyFont: ProseFont | undefined
  /** The font of h1 to h6 and of `Heading`. `undefined` is the code font */
  headingFont: ProseFont | undefined
  /** The prose fonts the provider offers, in order, for the body and headings */
  availableProseFonts: readonly AvailableFont[]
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
