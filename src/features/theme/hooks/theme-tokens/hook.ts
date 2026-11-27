import { useCSSVariables } from "../../../../hooks/css-variables/hook.js"
import { usePortalContainer } from "../../../../hooks/portal/hook.js"
import { useTheme } from "../theme/hook.js"

/**
 * Read the value of each `--asd14-` token in the nearest `ThemeScope`, again
 * after a theme or a color scheme change. Inside
 * `<ThemeScope theme="flexoki">`, it reads Flexoki's. A token the theme does not
 * set has no key.
 *
 * It reads them on the scope's container for popups: an element inside the
 * scope, where every token inherits the scope's value.
 *
 * @throws {Error} Outside `<ThemeProvider>`
 *
 * @example
 * const tokens = useThemeTokens()
 *
 * tokens["--asd14-color-accent"]
 * // => "#d65d0e"
 */
const useThemeTokens = (): Record<string, string> => {
  const [{ theme, isDarkMode }] = useTheme()
  const { container } = usePortalContainer()

  return useCSSVariables(container, {
    prefix: "--asd14-",
    deps: [theme, isDarkMode],
  })
}

export { useThemeTokens }
