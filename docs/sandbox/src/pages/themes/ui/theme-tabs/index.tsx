import { Tabs, useTheme } from "@asd14/ui"
import type { ThemeName } from "@asd14/ui"
import { ColorSchemeSwitch } from "@self/ui/color-scheme-switch/index.tsx"
import type { FC } from "react"

import flexokiCss from "../../../../../../../src/design-system/2_tokens/themes/flexoki.css?raw"
import gruvboxMaterialCss from "../../../../../../../src/design-system/2_tokens/themes/gruvbox-material.css?raw"
import gruvboxCss from "../../../../../../../src/design-system/2_tokens/themes/gruvbox.css?raw"
import melangeCss from "../../../../../../../src/design-system/2_tokens/themes/melange.css?raw"
import mutantCss from "../../../../../../../src/design-system/2_tokens/themes/mutant.css?raw"
import { ThemeSection } from "../theme-section/index.tsx"

// A record, so a theme the kit adds fails the typecheck here
const THEME_SOURCES: Record<ThemeName, string> = {
  "gruvbox": gruvboxCss,
  "gruvbox-material": gruvboxMaterialCss,
  "flexoki": flexokiCss,
  "melange": melangeCss,
  "mutant": mutantCss,
}

/**
 * Tabs of the themes the `ThemeProvider` offers. A tab switches the theme of
 * the whole sandbox, and shows the section of that theme. The toolbar holds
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
        content: <ThemeSection source={THEME_SOURCES[name]} />,
      }))}
    />
  )
}

export { ThemeTabs }
