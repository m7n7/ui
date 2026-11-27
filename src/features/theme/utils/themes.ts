import type { ParseJsonProps } from "../../../utils/parse-json.js"

/**
 * The name of a theme: the value of `data-asd14-theme` its CSS matches, eg.
 * `"gruvbox"`. An app may add its own, see `THEMES`
 */
type ThemeName = string

/** A theme the provider offers */
type AvailableTheme = {
  /** The theme, eg. `"gruvbox-material"` */
  name: ThemeName
  /** Its name as a UI shows it, eg. "Gruvbox Material" */
  label: string
}

/**
 * The kit's themes, each a palette and its semantic tokens, see
 * design-system/2_tokens/themes/. An app adds its own theme by shipping its
 * CSS, in the palette shape of decision 06, and listing it next to them.
 *
 * @example
 * <ThemeProvider
 *   availableThemes={[...THEMES, { name: "mine", label: "Mine" }]}
 * />
 */
const THEMES = [
  { name: "gruvbox", label: "Gruvbox" },
  { name: "gruvbox-material", label: "Gruvbox Material" },
  { name: "flexoki", label: "Flexoki" },
  { name: "melange", label: "Melange" },
] as const satisfies readonly AvailableTheme[]

/** The `asd14` prefix keeps the key apart from the app's keys */
const THEME_KEY = "asd14-theme"

/**
 * Build the props that read the stored theme. A value that is no longer one of
 * `availableThemes` reads as `defaultTheme`.
 *
 * @example
 * toThemeProps("gruvbox", THEMES).defaultValue // => "gruvbox"
 */
const toThemeProps = (
  defaultTheme: ThemeName,
  availableThemes: readonly AvailableTheme[]
): ParseJsonProps<ThemeName> => ({
  isValid: (value): value is ThemeName =>
    availableThemes.some(({ name }) => name === value),
  defaultValue: defaultTheme,
})

export { THEME_KEY, THEMES, toThemeProps }
export type { AvailableTheme, ThemeName }
