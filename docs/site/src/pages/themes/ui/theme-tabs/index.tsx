import { Tabs, useTheme } from "@asd14/ui"
import type { THEMES } from "@asd14/ui"
import { ColorSchemeSwitch } from "@self/ui/color-scheme-switch/index.tsx"
import type { FC } from "react"

import flexokiCss from "../../../../../../../src/design-system/2_tokens/themes/flexoki.css?raw"
import gruvboxMaterialCss from "../../../../../../../src/design-system/2_tokens/themes/gruvbox-material.css?raw"
import gruvboxCss from "../../../../../../../src/design-system/2_tokens/themes/gruvbox.css?raw"
import melangeCss from "../../../../../../../src/design-system/2_tokens/themes/melange.css?raw"
import { ThemeSection } from "../theme-section/index.tsx"

type KitThemeName = (typeof THEMES)[number]["name"]

// A record, so a theme the kit adds fails the typecheck here
const THEME_SOURCES: Record<KitThemeName, string> = {
  "gruvbox": gruvboxCss,
  "gruvbox-material": gruvboxMaterialCss,
  "flexoki": flexokiCss,
  "melange": melangeCss,
}

/** The text of a kit theme's file, or `undefined` for an app's own theme */
const findThemeSource = (name: string) =>
  Object.entries(THEME_SOURCES).find(([kitName]) => kitName === name)?.[1]

/**
 * Tabs of the themes the `ThemeProvider` offers. A tab switches the theme of
 * the whole docs site, and shows the section of that theme. The toolbar holds
 * the scheme switch.
 *
 * @example
 * <ThemeTabs />
 */
const ThemeTabs: FC = () => {
  const [{ theme, availableThemes }, { setTheme }] = useTheme()

  return (
    <Tabs
      aria-label="Theme"
      value={theme}
      onChange={setTheme}
      toolbar={<ColorSchemeSwitch />}
      tabs={availableThemes.map(({ name, label }) => ({
        value: name,
        label,
        content: <ThemeSection source={findThemeSource(name) ?? ""} />,
      }))}
    />
  )
}

export { ThemeTabs }
