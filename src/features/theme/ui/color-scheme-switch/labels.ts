/** The strings ColorSchemeSwitch renders */
type ColorSchemeSwitchLabels = {
  /** Names the switch, for screen readers */
  name: string
  /** The option that picks the dark scheme */
  dark: string
  /** The option that follows the system's scheme */
  system: string
  /** The option that picks the light scheme */
  light: string
}

/** The English defaults of ColorSchemeSwitchLabels */
const COLOR_SCHEME_SWITCH_LABELS: ColorSchemeSwitchLabels = {
  name: "Color scheme",
  dark: "Dark",
  system: "System",
  light: "Light",
}

export { COLOR_SCHEME_SWITCH_LABELS }
export type { ColorSchemeSwitchLabels }
