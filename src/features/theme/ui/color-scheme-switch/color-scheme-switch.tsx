import type { FC } from "react"

import { COLOR_SCHEME_SWITCH_LABELS } from "./labels.js"
import type { ColorSchemeSwitchLabels } from "./labels.js"
import {
  DeviceDesktopIcon,
  MoonIcon,
  SunIcon,
} from "../../../../components/icon/index.js"
import { SegmentedControl } from "../../../../components/segmented-control/segmented-control.js"
import type { SegmentedControlProps } from "../../../../components/segmented-control/segmented-control.js"
import { useTheme } from "../../hooks/theme.js"

type ColorSchemeSwitchProps = {
  /** @default "md" */
  size?: SegmentedControlProps<string>["size"]
  /**
   * The strings ColorSchemeSwitch renders. Useful for i18n and screen readers.
   * A key left out uses its English default, from `COLOR_SCHEME_SWITCH_LABELS`
   */
  labels?: Partial<ColorSchemeSwitchLabels>
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
}

/**
 * A switch between the dark, the system and the light color scheme.
 *
 * It reads and sets the scheme of the nearest `ThemeProvider` or
 * `ThemeScope`.
 *
 * @example
 * <ColorSchemeSwitch />
 *
 * @see {@link ThemeRadioGroup} to pick the theme
 */
const ColorSchemeSwitch: FC<ColorSchemeSwitchProps> = ({
  size,
  labels,
  className,
}) => {
  const { name, dark, system, light } = {
    ...COLOR_SCHEME_SWITCH_LABELS,
    ...labels,
  }
  const [{ colorScheme }, { setColorScheme }] = useTheme()

  return (
    <SegmentedControl
      aria-label={name}
      className={className}
      size={size}
      options={[
        { value: "dark", label: dark, icon: <MoonIcon /> },
        { value: "system", label: system, icon: <DeviceDesktopIcon /> },
        { value: "light", label: light, icon: <SunIcon /> },
      ]}
      value={colorScheme}
      onChange={setColorScheme}
    />
  )
}

ColorSchemeSwitch.displayName = "ASD14ColorSchemeSwitch"

export { ColorSchemeSwitch }
export type { ColorSchemeSwitchProps }
