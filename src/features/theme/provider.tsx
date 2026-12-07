import { useMemo, useSyncExternalStore } from "react"
import type { FC, ReactNode } from "react"

import { ThemeContext } from "./context.js"
import type { ThemeContextValue } from "./context.js"
import { ThemeScope } from "./scope.js"
import {
  COLOR_SCHEMES,
  COLOR_SCHEME_KEY,
  COLOR_SCHEME_PROPS,
  readIsSystemDarkMode,
  readServerIsSystemDarkMode,
  subscribeToSystemDarkMode,
} from "./utils/color-schemes.js"
import {
  BODY_FONT_KEY,
  CODE_FONTS,
  CODE_FONT_KEY,
  HEADING_FONT_KEY,
  PROSE_FONTS,
  toAvailableFonts,
  toCodeFontProps,
  toProseFontProps,
} from "./utils/fonts.js"
import type { CodeFont, ProseFont } from "./utils/fonts.js"
import { THEME_KEY, THEMES, toThemeProps } from "./utils/themes.js"
import type { AvailableTheme, ThemeName } from "./utils/themes.js"
import { useLocalState } from "../../hooks/local-state/local-state.js"

type ThemeProviderProps = {
  children: ReactNode
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
  /**
   * The theme until the user picks one. It is one of `availableThemes`
   *
   * @default "gruvbox"
   */
  defaultTheme?: ThemeName
  /**
   * The themes the app offers, in order, each with its label. `useTheme` lists
   * them, and a stored theme outside them reads as `defaultTheme`. An app's own
   * theme needs its CSS, eg. `[data-asd14-theme="mine"] { … }`
   *
   * @default THEMES, every theme of the kit
   */
  availableThemes?: readonly AvailableTheme[]
  /**
   * The code font until the user picks one. It is one of `availableCodeFonts`
   *
   * @default "jetbrains-mono"
   */
  defaultCodeFont?: CodeFont
  /**
   * The code fonts the app offers, in order. A stored font outside them reads
   * as `defaultCodeFont`
   *
   * @default CODE_FONTS, every code font of the kit
   */
  availableCodeFonts?: readonly CodeFont[]
  /**
   * The fonts the app offers for the body and the headings, in order. A stored
   * font outside them reads as the code font
   *
   * @default PROSE_FONTS, every prose font of the kit
   */
  availableProseFonts?: readonly ProseFont[]
}

/**
 * Hold the theme, the color scheme and the fonts, and the ones the app offers.
 * Every child reads and sets them with `useTheme`. The provider keeps the
 * user's picks in localStorage, so they last across reloads and match across
 * tabs.
 *
 * It renders a `ThemeScope`: the element that scopes the kit's styles, with
 * the theme on `data-asd14-theme`, the scheme in use on
 * `data-asd14-color-scheme`, and the fonts on `data-asd14-code-font`,
 * `data-asd14-body-font` and `data-asd14-heading-font`, so the children render
 * with them in the same commit. Any element inside may set
 * `data-asd14-code-font` too, eg. one code sample in Fira Code. A
 * `PortalContainerProvider` inside it gives popups a container in the scope.
 *
 * Render it once, around the app. When the app fills the page, pass a class
 * with `min-height: 100dvh`, so the background covers it. The kit's utility
 * classes, eg. `flex`, style the elements inside the root, not the root
 * itself, so define that class in the app's CSS. Mark an element inside with
 * `data-asd14-boundary` to stop the kit's styles there.
 *
 * @throws {Error} When `availableThemes` lacks `defaultTheme`, or
 *   `availableCodeFonts` lacks `defaultCodeFont`
 *
 * @example
 * <ThemeProvider
 *   className={css.page}
 *   defaultTheme="mine"
 *   availableThemes={[...THEMES, { name: "mine", label: "Mine" }]}>
 *   <App />
 *   <div data-asd14-boundary id="other-app" />
 * </ThemeProvider>
 */
const ThemeProvider: FC<ThemeProviderProps> = ({
  children,
  className,
  defaultTheme = "gruvbox",
  availableThemes = THEMES,
  defaultCodeFont = "jetbrains-mono",
  availableCodeFonts = CODE_FONTS,
  availableProseFonts = PROSE_FONTS,
}) => {
  if (!availableThemes.some(({ name }) => name === defaultTheme)) {
    throw new Error(
      `ThemeProvider: defaultTheme "${defaultTheme}" is not one of availableThemes`
    )
  }

  if (!availableCodeFonts.includes(defaultCodeFont)) {
    throw new Error(
      `ThemeProvider: defaultCodeFont "${defaultCodeFont}" is not one of availableCodeFonts`
    )
  }

  const themeProps = useMemo(
    () => toThemeProps(defaultTheme, availableThemes),
    [defaultTheme, availableThemes]
  )
  const codeFontProps = useMemo(
    () => toCodeFontProps(defaultCodeFont, availableCodeFonts),
    [defaultCodeFont, availableCodeFonts]
  )
  const proseFontProps = useMemo(
    () => toProseFontProps(availableProseFonts),
    [availableProseFonts]
  )

  const [theme, setTheme] = useLocalState(THEME_KEY, themeProps)
  const [colorScheme, setColorScheme] = useLocalState(
    COLOR_SCHEME_KEY,
    COLOR_SCHEME_PROPS
  )
  const [codeFont, setCodeFont] = useLocalState(CODE_FONT_KEY, codeFontProps)
  const [bodyFont, setBodyFont] = useLocalState(BODY_FONT_KEY, proseFontProps)
  const [headingFont, setHeadingFont] = useLocalState(
    HEADING_FONT_KEY,
    proseFontProps
  )

  const isSystemDarkMode = useSyncExternalStore(
    subscribeToSystemDarkMode,
    readIsSystemDarkMode,
    readServerIsSystemDarkMode
  )

  // The user's choice wins, unless it is "system"
  const isDarkMode =
    colorScheme === "system" ? isSystemDarkMode : colorScheme === "dark"

  // Each with its label, for a picker
  const labeledCodeFonts = useMemo(
    () => toAvailableFonts(availableCodeFonts),
    [availableCodeFonts]
  )
  const labeledProseFonts = useMemo(
    () => toAvailableFonts(availableProseFonts),
    [availableProseFonts]
  )

  const value = useMemo<ThemeContextValue>(
    () => [
      {
        theme,
        availableThemes,
        colorScheme,
        availableColorSchemes: COLOR_SCHEMES,
        isDarkMode,
        codeFont,
        availableCodeFonts: labeledCodeFonts,
        bodyFont,
        headingFont,
        availableProseFonts: labeledProseFonts,
      },
      { setTheme, setColorScheme, setCodeFont, setBodyFont, setHeadingFont },
    ],
    [
      theme,
      availableThemes,
      colorScheme,
      isDarkMode,
      codeFont,
      labeledCodeFonts,
      bodyFont,
      headingFont,
      labeledProseFonts,
      setTheme,
      setColorScheme,
      setCodeFont,
      setBodyFont,
      setHeadingFont,
    ]
  )

  return (
    <ThemeContext value={value}>
      <ThemeScope className={className}>{children}</ThemeScope>
    </ThemeContext>
  )
}

ThemeProvider.displayName = "ASD14ThemeProvider"

export { ThemeProvider }
export type { ThemeProviderProps }
