import type { ParseJsonProps } from "../../../utils/parse-json.js"

/**
 * The user's choices of color scheme, in the order a picker shows them.
 * "system" follows the operating system
 */
const COLOR_SCHEMES = ["dark", "system", "light"] as const

type ColorScheme = (typeof COLOR_SCHEMES)[number]

/**
 * Check that a value is a color scheme, eg. one read from storage.
 *
 * @example
 * isColorScheme("dark") // => true
 * isColorScheme("dim") // => false
 */
const isColorScheme = (value: unknown): value is ColorScheme =>
  COLOR_SCHEMES.some(scheme => scheme === value)

const COLOR_SCHEME_KEY = "asd14-color-scheme"

/** No stored value, or one no longer allowed, is "system" */
const COLOR_SCHEME_PROPS: ParseJsonProps<ColorScheme> = {
  isValid: isColorScheme,
  defaultValue: "system",
}

const SYSTEM_DARK_MODE_QUERY = "(prefers-color-scheme: dark)"

const readIsSystemDarkMode = () =>
  window.matchMedia(SYSTEM_DARK_MODE_QUERY).matches

/**
 * The server has no `matchMedia`. It renders the light scheme, and so does the
 * browser while it hydrates, before it reads the system's dark mode
 */
const readServerIsSystemDarkMode = () => false

/**
 * Call `listener` when the system dark mode changes.
 */
const subscribeToSystemDarkMode = (listener: () => void) => {
  const systemDarkModeMedia = window.matchMedia(SYSTEM_DARK_MODE_QUERY)
  systemDarkModeMedia.addEventListener("change", listener)

  return () => {
    systemDarkModeMedia.removeEventListener("change", listener)
  }
}

export {
  COLOR_SCHEMES,
  COLOR_SCHEME_KEY,
  COLOR_SCHEME_PROPS,
  readIsSystemDarkMode,
  readServerIsSystemDarkMode,
  subscribeToSystemDarkMode,
}
export type { ColorScheme }
