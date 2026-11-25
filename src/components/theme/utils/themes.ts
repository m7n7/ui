import type { ParseJsonProps } from "../../../utils/parse-json.js"

/** The themes, each a palette and its semantic tokens, see design-system/2_tokens/themes/ */
const THEME_NAMES = [
  "gruvbox",
  "gruvbox-material",
  "flexoki",
  "melange",
  "mutant",
] as const

type ThemeName = (typeof THEME_NAMES)[number]

/** The name of each theme, as a UI shows it */
const THEME_LABELS: Record<ThemeName, string> = {
  "gruvbox": "Gruvbox",
  "gruvbox-material": "Gruvbox Material",
  "flexoki": "Flexoki",
  "melange": "Melange",
  "mutant": "Mutant",
}

/** A theme the provider offers */
type AvailableTheme = {
  /** The theme, eg. `"gruvbox-material"` */
  name: ThemeName
  /** Its name as a UI shows it, eg. "Gruvbox Material" */
  label: string
}

/**
 * Pair each theme with its label, in order.
 *
 * @example
 * toAvailableThemes(["mutant"]) // => [{ name: "mutant", label: "Mutant" }]
 */
const toAvailableThemes = (names: readonly ThemeName[]): AvailableTheme[] =>
  names.map(name => ({ name, label: THEME_LABELS[name] }))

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
 * Build the props that read the stored theme. A value that is no longer one of
 * `availableThemes` reads as `defaultTheme`.
 *
 * @example
 * toThemeProps("mutant", ["mutant"]).defaultValue // => "mutant"
 */
const toThemeProps = (
  defaultTheme: ThemeName,
  availableThemes: readonly ThemeName[]
): ParseJsonProps<ThemeName> => ({
  isValid: (value): value is ThemeName =>
    isThemeName(value) && availableThemes.includes(value),
  defaultValue: defaultTheme,
})

export { THEME_KEY, THEME_NAMES, isThemeName, toAvailableThemes, toThemeProps }
export type { AvailableTheme, ThemeName }
