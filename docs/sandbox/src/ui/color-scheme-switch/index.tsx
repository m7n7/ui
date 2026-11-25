import {
  DeviceDesktopIcon,
  MoonIcon,
  SunIcon,
  TriStateSwitch,
  useTheme,
} from "@asd14/ui"
import type { ColorScheme, TriStateSwitchProps } from "@asd14/ui"
import type { FC } from "react"

/** The option of each scheme. A scheme the kit adds fails the typecheck here */
const OPTIONS: Record<
  ColorScheme,
  TriStateSwitchProps<ColorScheme>["options"][number]
> = {
  dark: { value: "dark", label: "Dark", icon: <MoonIcon /> },
  system: { value: "system", label: "System", icon: <DeviceDesktopIcon /> },
  light: { value: "light", label: "Light", icon: <SunIcon /> },
}

/**
 * Switch the color scheme between dark, system and light: a `TriStateSwitch`
 * over the scheme of `useTheme`.
 *
 * @example
 * <ColorSchemeSwitch />
 */
const ColorSchemeSwitch: FC = () => {
  const [{ colorScheme }, { setColorScheme }] = useTheme()

  return (
    <TriStateSwitch
      label="Color scheme"
      options={[OPTIONS.dark, OPTIONS.system, OPTIONS.light]}
      value={colorScheme}
      onChange={setColorScheme}
    />
  )
}

export { ColorSchemeSwitch }
