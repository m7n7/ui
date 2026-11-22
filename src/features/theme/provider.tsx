import { useMemo, useSyncExternalStore } from "react"
import type { FC, ReactNode } from "react"

import { ThemeContext } from "./context.js"
import type { ThemeContextValue } from "./context.js"
import {
  COLOR_SCHEME_KEY,
  COLOR_SCHEME_PROPS,
  readIsSystemDarkMode,
  readServerIsSystemDarkMode,
  subscribeToSystemDarkMode,
} from "./utils/color-schemes.js"
import {
  BODY_FONT_KEY,
  CODE_FONT_KEY,
  CODE_FONT_PROPS,
  HEADING_FONT_KEY,
  PROSE_FONT_PROPS,
} from "./utils/fonts.js"
import { THEME_KEY, toThemeProps } from "./utils/themes.js"
import type { ThemeName } from "./utils/themes.js"
import { useLocalState } from "../../hooks/local-state/hook.js"
import { PortalContainerProvider } from "../../hooks/portal/provider.js"

type ThemeProviderProps = {
  children: ReactNode
  className?: string
  /**
   * The theme until the user picks one
   *
   * @default "mutant"
   */
  defaultTheme?: ThemeName
}

/**
 * Hold the theme, the color scheme and the fonts. Every child reads and sets
 * them with `useTheme`. The provider keeps them in localStorage, so they last
 * across reloads and match across tabs.
 *
 * It renders the element that scopes the kit's styles: the theme on
 * `data-asd14-theme`, the scheme in use on `data-asd14-color-scheme`, and the
 * fonts on `data-asd14-code-font`, `data-asd14-body-font` and
 * `data-asd14-heading-font`, so the children render with them in the same
 * commit. Any element inside may set `data-asd14-code-font` too, eg. one code
 * sample in Fira Code. A `PortalContainerProvider` inside it gives popups a
 * container in the scope.
 *
 * Render it once, around the app. When the app fills the page, pass a class
 * with `min-height: 100dvh`, so the background covers it. The kit's utility
 * classes, eg. `flex`, style the elements inside the root, not the root
 * itself, so define that class in the app's CSS. Mark an element inside with
 * `data-asd14-boundary` to stop the kit's styles there.
 *
 * @example
 * ```tsx
 * <ThemeProvider className={css.page} defaultTheme="mutant">
 *   <App />
 *   <div data-asd14-boundary id="other-app" />
 * </ThemeProvider>
 * ```
 */
const ThemeProvider: FC<ThemeProviderProps> = ({
  children,
  className,
  defaultTheme = "mutant",
}) => {
  const themeProps = useMemo(() => toThemeProps(defaultTheme), [defaultTheme])
  const [theme, setTheme] = useLocalState(THEME_KEY, themeProps)
  const [colorScheme, setColorScheme] = useLocalState(
    COLOR_SCHEME_KEY,
    COLOR_SCHEME_PROPS
  )
  const [codeFont, setCodeFont] = useLocalState(CODE_FONT_KEY, CODE_FONT_PROPS)
  const [bodyFont, setBodyFont] = useLocalState(BODY_FONT_KEY, PROSE_FONT_PROPS)
  const [headingFont, setHeadingFont] = useLocalState(
    HEADING_FONT_KEY,
    PROSE_FONT_PROPS
  )

  const isSystemDarkMode = useSyncExternalStore(
    subscribeToSystemDarkMode,
    readIsSystemDarkMode,
    readServerIsSystemDarkMode
  )

  // The user's choice wins, unless it is "system"
  const isDarkMode =
    colorScheme === "system" ? isSystemDarkMode : colorScheme === "dark"

  const value = useMemo<ThemeContextValue>(
    () => [
      { theme, colorScheme, isDarkMode, codeFont, bodyFont, headingFont },
      { setTheme, setColorScheme, setCodeFont, setBodyFont, setHeadingFont },
    ],
    [
      theme,
      colorScheme,
      isDarkMode,
      codeFont,
      bodyFont,
      headingFont,
      setTheme,
      setColorScheme,
      setCodeFont,
      setBodyFont,
      setHeadingFont,
    ]
  )

  return (
    <ThemeContext value={value}>
      <div
        className={className}
        data-asd14-theme={theme}
        data-asd14-color-scheme={isDarkMode ? "dark" : "light"}
        data-asd14-code-font={codeFont}
        data-asd14-body-font={bodyFont}
        data-asd14-heading-font={headingFont}>
        <PortalContainerProvider>{children}</PortalContainerProvider>
      </div>
    </ThemeContext>
  )
}

ThemeProvider.displayName = "ASD14ThemeProvider"

export { ThemeProvider }
export type { ThemeProviderProps }
