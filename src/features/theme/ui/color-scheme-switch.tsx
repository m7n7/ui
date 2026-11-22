import type { FC } from "react"

import { DeviceDesktopIcon } from "../../../ui/icon/device-desktop-icon.js"
import { MoonIcon } from "../../../ui/icon/moon-icon.js"
import { SunIcon } from "../../../ui/icon/sun-icon.js"
import { TriStateSwitch } from "../../../ui/tri-state-switch/tri-state-switch.js"
import type { TriStateSwitchProps } from "../../../ui/tri-state-switch/tri-state-switch.js"
import { useTheme } from "../hook.js"
import type { ColorScheme } from "../utils/color-schemes.js"

const OPTIONS: TriStateSwitchProps<ColorScheme>["options"] = [
  { value: "dark", label: "Dark", icon: <MoonIcon /> },
  { value: "system", label: "System", icon: <DeviceDesktopIcon /> },
  { value: "light", label: "Light", icon: <SunIcon /> },
]

type ColorSchemeSwitchProps = {
  className?: string
}

/**
 * Switch the color scheme between dark, system and light.
 *
 * @example
 * ```tsx
 * <ColorSchemeSwitch />
 * ```
 */
const ColorSchemeSwitch: FC<ColorSchemeSwitchProps> = ({ className }) => {
  const [{ colorScheme }, { setColorScheme }] = useTheme()

  return (
    <TriStateSwitch
      className={className}
      label="Color scheme"
      options={OPTIONS}
      value={colorScheme}
      onChange={setColorScheme}
    />
  )
}

ColorSchemeSwitch.displayName = "ASD14ColorSchemeSwitch"

export { ColorSchemeSwitch }
export type { ColorSchemeSwitchProps }
