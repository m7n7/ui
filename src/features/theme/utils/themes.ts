import type { ParseJsonProps } from "../../../utils/parse-json.js"

/** The themes, each a palette and its semantic tokens, see design-system/themes/ */
const THEME_NAMES = [
  "gruvbox",
  "gruvbox-material",
  "flexoki",
  "melange",
  "mutant",
] as const

type ThemeName = (typeof THEME_NAMES)[number]

/**
 * Check that a value is a theme name, eg. one read from storage or a form.
 *
 * @example
 * isThemeName("flexoki") // => true
 * isThemeName("solarized") // => false
 */
const isThemeName = (value: unknown): value is ThemeName =>
  THEME_NAMES.some(name => name === value)

/** The `asd14` prefix keeps the key apart from the app's keys */
const THEME_KEY = "asd14-theme"

/**
 * Build the props that read the stored theme. A value that is no longer a
 * theme reads as `defaultTheme`.
 *
 * @example
 * toThemeProps("mutant").defaultValue // => "mutant"
 */
const toThemeProps = (defaultTheme: ThemeName): ParseJsonProps<ThemeName> => ({
  isValid: isThemeName,
  defaultValue: defaultTheme,
})

export { THEME_KEY, THEME_NAMES, isThemeName, toThemeProps }
export type { ThemeName }
