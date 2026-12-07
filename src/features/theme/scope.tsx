import { useMemo } from "react"
import type { FC, ReactNode } from "react"

import { ThemeContext } from "./context.js"
import type { ThemeContextValue } from "./context.js"
import { useTheme } from "./hooks/theme.js"
import type { ThemeName } from "./utils/themes.js"
import { PortalContainerProvider } from "../../hooks/portal/provider.js"

type ThemeScopeProps = {
  children: ReactNode
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
  /**
   * The theme inside the scope
   *
   * @default the theme around it
   */
  theme?: ThemeName
  /**
   * The scheme inside the scope
   *
   * @default the scheme in use around it
   */
  colorScheme?: "dark" | "light"
}

/**
 * Render the children in a theme and a color scheme, eg. a preview of another
 * theme. It renders the element that scopes the kit's styles, with the fonts
 * of the nearest `ThemeProvider`, and a container for popups, so a popup
 * inside takes the scope's theme too. `useTheme` inside reads the scope's
 * theme and scheme. Its setters still change the provider's.
 *
 * @throws {Error} Outside `<ThemeProvider>`
 *
 * @example
 * <ThemeScope theme="flexoki" colorScheme="light">
 *   <Button>Save</Button>
 * </ThemeScope>
 */
const ThemeScope: FC<ThemeScopeProps> = ({
  children,
  className,
  theme,
  colorScheme,
}) => {
  const [state, actions] = useTheme()
  const scopedTheme = theme ?? state.theme
  const isDarkMode =
    colorScheme === undefined ? state.isDarkMode : colorScheme === "dark"

  const value = useMemo<ThemeContextValue>(
    () => [
      {
        ...state,
        theme: scopedTheme,
        colorScheme: colorScheme ?? state.colorScheme,
        isDarkMode,
      },
      actions,
    ],
    [state, actions, scopedTheme, colorScheme, isDarkMode]
  )

  return (
    <ThemeContext value={value}>
      <div
        className={className}
        data-mtnt-theme={scopedTheme}
        data-mtnt-color-scheme={isDarkMode ? "dark" : "light"}
        data-mtnt-code-font={state.codeFont}
        data-mtnt-body-font={state.bodyFont}
        data-mtnt-heading-font={state.headingFont}>
        <PortalContainerProvider>{children}</PortalContainerProvider>
      </div>
    </ThemeContext>
  )
}

ThemeScope.displayName = "MTNTThemeScope"

export { ThemeScope }
export type { ThemeScopeProps }
